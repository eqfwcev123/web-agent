use wasm_bindgen::prelude::*;
use regex::Regex;
use lazy_static::lazy_static;
use std::collections::HashMap;

// Import the `console.log` function from the browser's console
#[wasm_bindgen]
extern "C" {
    #[wasm_bindgen(js_namespace = console)]
    fn log(s: &str);
}

// Define a macro to make console.log easier to use
macro_rules! console_log {
    ($($t:tt)*) => (log(&format_args!($($t)*).to_string()))
}

// JSX parsing patterns
lazy_static! {
    static ref JSX_ELEMENT_REGEX: Regex = Regex::new(r"<(\w+)([^>]*?)>(.*?)</(\w+)>").unwrap();
    static ref JSX_SELF_CLOSING_REGEX: Regex = Regex::new(r"<(\w+)([^>]*?)\s*/>").unwrap();
    static ref JSX_PROPS_REGEX: Regex = Regex::new(r#"(\w+)=\{([^}]+)\}|(\w+)="([^"]+)""#).unwrap();
    static ref IMPORT_REGEX: Regex = Regex::new(r#"import\s+(?:\{([^}]+)\}|(\w+))\s+from\s+["']([^"']+)["']"#).unwrap();
}

// Simple test function to verify WASM is working
#[wasm_bindgen]
pub fn greet(name: &str) -> String {
    console_log!("Hello from Rust! Greeting: {}", name);
    format!("Hello, {}! This message is from Rust+WASM 🦀", name)
}

// Simple math function to test
#[wasm_bindgen]
pub fn add(a: i32, b: i32) -> i32 {
    a + b
}

#[derive(Debug, Clone)]
struct ImportInfo {
    module: String,
    imports: Vec<String>,
    default_import: Option<String>,
}

#[derive(Debug, Clone)]
struct TransformResult {
    code: String,
    imports: Vec<ImportInfo>,
    has_jsx: bool,
}

// This will be our main React bundler struct
#[wasm_bindgen]
pub struct ReactBundler {
    files: HashMap<String, String>,
    dependencies: HashMap<String, String>,
}

#[wasm_bindgen]
impl ReactBundler {
    #[wasm_bindgen(constructor)]
    pub fn new() -> ReactBundler {
        // Set panic hook for better error messages
        console_error_panic_hook::set_once();
        console_log!("ReactBundler initialized!");
        
        let mut bundler = ReactBundler {
            files: HashMap::new(),
            dependencies: HashMap::new(),
        };
        
        // Add common React dependencies
        bundler.add_dependency("react", "18.0.0");
        bundler.add_dependency("react-dom", "18.0.0");
        bundler.add_dependency("@mui/material", "5.0.0");
        
        bundler
    }
    
    #[wasm_bindgen]
    pub fn add_file(&mut self, path: &str, content: &str) {
        console_log!("Adding file: {}", path);
        self.files.insert(path.to_string(), content.to_string());
    }
    
    #[wasm_bindgen]
    pub fn get_file(&self, path: &str) -> Option<String> {
        self.files.get(path).cloned()
    }
    
    #[wasm_bindgen]
    pub fn list_files(&self) -> String {
        let files: Vec<String> = self.files.keys().map(|k| k.clone()).collect();
        files.join(", ")
    }
    
    #[wasm_bindgen]
    pub fn add_dependency(&mut self, name: &str, version: &str) {
        self.dependencies.insert(name.to_string(), version.to_string());
    }
    
    // Enhanced JSX transformation
    #[wasm_bindgen]
    pub fn transform_jsx(&self, jsx_code: &str) -> String {
        console_log!("Transforming JSX: {}", jsx_code);
        
        let result = self.transform_jsx_internal(jsx_code);
        result.code
    }
    
    // Bundle entire project
    #[wasm_bindgen]
    pub fn bundle_project(&self, entry_file: &str) -> String {
        console_log!("Bundling project with entry: {}", entry_file);
        
        if let Some(entry_content) = self.files.get(entry_file) {
            let transformed = self.transform_jsx_internal(entry_content);
            
            // Create a complete bundle
            let mut bundle = String::new();
            
            // Add React runtime
            bundle.push_str("const React = window.React;\n");
            bundle.push_str("const ReactDOM = window.ReactDOM;\n");
            bundle.push_str("const { createElement: h, Fragment } = React;\n\n");
            
            // Add Material-UI if needed
            if transformed.imports.iter().any(|imp| imp.module.contains("@mui")) {
                bundle.push_str("const MaterialUI = window.MaterialUI;\n");
                bundle.push_str("const { Button, TextField, Box, Typography, Paper } = MaterialUI;\n\n");
            }
            
            // Add the transformed code
            bundle.push_str(&transformed.code);
            
            // Add render call
            bundle.push_str("\n\n// Render the component\n");
            bundle.push_str("const container = document.getElementById('root');\n");
            bundle.push_str("if (container && typeof App !== 'undefined') {\n");
            bundle.push_str("  const root = ReactDOM.createRoot(container);\n");
            bundle.push_str("  root.render(React.createElement(App));\n");
            bundle.push_str("}\n");
            
            bundle
        } else {
            format!("// Error: Entry file '{}' not found", entry_file)
        }
    }
}

impl ReactBundler {
    fn transform_jsx_internal(&self, code: &str) -> TransformResult {
        let mut result_code = code.to_string();
        let mut imports = Vec::new();
        let mut has_jsx = false;
        
        // Extract imports
        for cap in IMPORT_REGEX.captures_iter(code) {
            let module = cap.get(3).unwrap().as_str();
            let mut import_info = ImportInfo {
                module: module.to_string(),
                imports: Vec::new(),
                default_import: None,
            };
            
            if let Some(named_imports) = cap.get(1) {
                // Named imports: import { Button, TextField } from '@mui/material'
                for import in named_imports.as_str().split(',') {
                    import_info.imports.push(import.trim().to_string());
                }
            }
            
            if let Some(default_import) = cap.get(2) {
                // Default import: import React from 'react'
                import_info.default_import = Some(default_import.as_str().to_string());
            }
            
            imports.push(import_info);
        }
        
        // Remove import statements
        result_code = IMPORT_REGEX.replace_all(&result_code, "").to_string();
        
        // Transform JSX elements
        result_code = self.transform_jsx_elements(&result_code, &mut has_jsx);
        
        TransformResult {
            code: result_code,
            imports,
            has_jsx,
        }
    }
    
    fn transform_jsx_elements(&self, code: &str, has_jsx: &mut bool) -> String {
        let mut result = code.to_string();
        
        // First, transform self-closing tags: <Button />
        result = JSX_SELF_CLOSING_REGEX.replace_all(&result, |caps: &regex::Captures| {
            *has_jsx = true;
            let tag = &caps[1];
            let props = if caps.len() > 2 { &caps[2] } else { "" };
            let props_obj = self.parse_jsx_props(props);
            format!("h('{}', {})", tag, props_obj)
        }).to_string();
        
        // Transform regular tags using simple matching
        // Handle innermost tags first by repeatedly applying the transformation
        let mut iterations = 0;
        const MAX_ITERATIONS: usize = 10;
        
        while iterations < MAX_ITERATIONS {
            let original_result = result.clone();
            
            result = JSX_ELEMENT_REGEX.replace_all(&result, |caps: &regex::Captures| {
                let opening_tag = &caps[1];
                let closing_tag = &caps[4];
                
                // Only transform if tags match and content doesn't contain nested tags of same type
                if opening_tag == closing_tag {
                    let props = if caps.len() > 2 { &caps[2] } else { "" };
                    let children = &caps[3];
                    
                    // Simple check: if children contain the same tag, skip this iteration
                    let nested_check = format!("<{}", opening_tag);
                    if !children.contains(&nested_check) {
                        *has_jsx = true;
                        let props_obj = self.parse_jsx_props(props);
                        
                        if children.trim().is_empty() {
                            format!("h('{}', {})", opening_tag, props_obj)
                        } else {
                            format!("h('{}', {}, {})", opening_tag, props_obj, children.trim())
                        }
                    } else {
                        // Return original for now, will be processed in next iteration
                        caps.get(0).unwrap().as_str().to_string()
                    }
                } else {
                    // Return original if tags don't match
                    caps.get(0).unwrap().as_str().to_string()
                }
            }).to_string();
            
            // If no changes were made, break
            if result == original_result {
                break;
            }
            
            iterations += 1;
        }
        
        result
    }
    
    fn parse_jsx_props(&self, props_str: &str) -> String {
        if props_str.trim().is_empty() {
            return "null".to_string();
        }
        
        let mut props = Vec::new();
        
        for cap in JSX_PROPS_REGEX.captures_iter(props_str) {
            if let (Some(name), Some(value)) = (cap.get(1), cap.get(2)) {
                // Expression prop: onClick={handleClick}
                props.push(format!("{}: {}", name.as_str(), value.as_str()));
            } else if let (Some(name), Some(value)) = (cap.get(3), cap.get(4)) {
                // String prop: className="button"
                props.push(format!("{}: '{}'", name.as_str(), value.as_str()));
            }
        }
        
        if props.is_empty() {
            "null".to_string()
        } else {
            format!("{{ {} }}", props.join(", "))
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_add() {
        assert_eq!(add(2, 3), 5);
    }

    #[test]
    fn test_bundler() {
        let mut bundler = ReactBundler::new();
        bundler.add_file("test.jsx", "<div>Hello</div>");
        assert_eq!(bundler.get_file("test.jsx"), Some("<div>Hello</div>".to_string()));
    }
    
    #[test]
    fn test_jsx_transform() {
        let bundler = ReactBundler::new();
        let jsx = "<Button onClick={handleClick}>Click me</Button>";
        let result = bundler.transform_jsx(jsx);
        assert!(result.contains("h('Button'"));
        assert!(result.contains("onClick: handleClick"));
    }
}
