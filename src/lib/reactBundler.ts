import init, {
  ReactBundler as WasmBundler,
  greet,
  add,
} from "../wasm-bundler/pkg/wasm_bundler.js";

export class ReactBundler {
  private wasmBundler: WasmBundler | null = null;
  private initialized = false;

  async init() {
    if (!this.initialized) {
      console.log("Initializing WASM module...");

      // Initialize the WASM module
      await init();

      // Create the bundler instance
      this.wasmBundler = new WasmBundler();
      this.initialized = true;

      console.log("WASM module initialized successfully! 🦀");
    }
  }

  async addFile(path: string, content: string): Promise<void> {
    await this.init();
    this.wasmBundler!.add_file(path, content);
  }

  async getFile(path: string): Promise<string | undefined> {
    await this.init();
    return this.wasmBundler!.get_file(path);
  }

  async listFiles(): Promise<string> {
    await this.init();
    return this.wasmBundler!.list_files();
  }

  async transformJSX(jsxCode: string): Promise<string> {
    await this.init();
    return this.wasmBundler!.transform_jsx(jsxCode);
  }

  async bundleProject(entryFile: string): Promise<string> {
    await this.init();
    return this.wasmBundler!.bundle_project(entryFile);
  }

  async addDependency(name: string, version: string): Promise<void> {
    await this.init();
    this.wasmBundler!.add_dependency(name, version);
  }

  // Helper functions for testing
  async testGreeting(name: string): Promise<string> {
    await this.init();
    return greet(name);
  }

  async testMath(a: number, b: number): Promise<number> {
    await this.init();
    return add(a, b);
  }
}

// Export a singleton instance
export const reactBundler = new ReactBundler();
