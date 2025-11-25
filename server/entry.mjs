import { setGlobalContext_prodBuildEntry } from "vike/__internal";
globalThis.__VIKE__IS_DEV = false;
globalThis.__VIKE__IS_CLIENT = false;
globalThis.__VIKE__IS_DEBUG = false;
const pageFilesLazy = {};
const pageFilesEager = {};
const pageFilesExportNamesLazy = {};
const pageFilesExportNamesEager = {};
const pageFilesList = [];
const neverLoaded = {};
const pageConfigsSerialized = [
  {
    pageId: "/pages/_error",
    isErrorPage: true,
    routeFilesystem: void 0,
    loadVirtualFilePageEntry: () => ({ moduleId: "virtual:vike:page-entry:server:/pages/_error", moduleExportsPromise: import("./entries/pages_error.mjs") }),
    configValuesSerialized: {
      ["isClientRuntimeLoaded"]: {
        type: "computed",
        definedAtData: null,
        valueSerialized: {
          type: "js-serialized",
          value: true
        }
      },
      ["clientRouting"]: {
        type: "standard",
        definedAtData: { "filePathToShowToUser": "vike-react/config", "fileExportPathToShowToUser": ["default", "clientRouting"] },
        valueSerialized: {
          type: "js-serialized",
          value: true
        }
      }
    }
  },
  {
    pageId: "/pages/index",
    isErrorPage: void 0,
    routeFilesystem: { "routeString": "/", "definedAtLocation": "/pages/index/" },
    loadVirtualFilePageEntry: () => ({ moduleId: "virtual:vike:page-entry:server:/pages/index", moduleExportsPromise: import("./entries/pages_index.mjs") }),
    configValuesSerialized: {
      ["isClientRuntimeLoaded"]: {
        type: "computed",
        definedAtData: null,
        valueSerialized: {
          type: "js-serialized",
          value: true
        }
      },
      ["clientRouting"]: {
        type: "standard",
        definedAtData: { "filePathToShowToUser": "vike-react/config", "fileExportPathToShowToUser": ["default", "clientRouting"] },
        valueSerialized: {
          type: "js-serialized",
          value: true
        }
      }
    }
  },
  {
    pageId: "/pages/star-wars/@id",
    isErrorPage: void 0,
    routeFilesystem: { "routeString": "/star-wars/@id", "definedAtLocation": "/pages/star-wars/@id/" },
    loadVirtualFilePageEntry: () => ({ moduleId: "virtual:vike:page-entry:server:/pages/star-wars/@id", moduleExportsPromise: import("./entries/pages_star-wars_-id.mjs") }),
    configValuesSerialized: {
      ["isClientRuntimeLoaded"]: {
        type: "computed",
        definedAtData: null,
        valueSerialized: {
          type: "js-serialized",
          value: true
        }
      },
      ["clientRouting"]: {
        type: "standard",
        definedAtData: { "filePathToShowToUser": "vike-react/config", "fileExportPathToShowToUser": ["default", "clientRouting"] },
        valueSerialized: {
          type: "js-serialized",
          value: true
        }
      }
    }
  },
  {
    pageId: "/pages/star-wars/index",
    isErrorPage: void 0,
    routeFilesystem: { "routeString": "/star-wars", "definedAtLocation": "/pages/star-wars/index/" },
    loadVirtualFilePageEntry: () => ({ moduleId: "virtual:vike:page-entry:server:/pages/star-wars/index", moduleExportsPromise: import("./entries/pages_star-wars_index.mjs") }),
    configValuesSerialized: {
      ["isClientRuntimeLoaded"]: {
        type: "computed",
        definedAtData: null,
        valueSerialized: {
          type: "js-serialized",
          value: true
        }
      },
      ["clientRouting"]: {
        type: "standard",
        definedAtData: { "filePathToShowToUser": "vike-react/config", "fileExportPathToShowToUser": ["default", "clientRouting"] },
        valueSerialized: {
          type: "js-serialized",
          value: true
        }
      }
    }
  },
  {
    pageId: "/pages/todo",
    isErrorPage: void 0,
    routeFilesystem: { "routeString": "/todo", "definedAtLocation": "/pages/todo/" },
    loadVirtualFilePageEntry: () => ({ moduleId: "virtual:vike:page-entry:server:/pages/todo", moduleExportsPromise: import("./entries/pages_todo.mjs") }),
    configValuesSerialized: {
      ["isClientRuntimeLoaded"]: {
        type: "computed",
        definedAtData: null,
        valueSerialized: {
          type: "js-serialized",
          value: true
        }
      },
      ["clientRouting"]: {
        type: "standard",
        definedAtData: { "filePathToShowToUser": "vike-react/config", "fileExportPathToShowToUser": ["default", "clientRouting"] },
        valueSerialized: {
          type: "js-serialized",
          value: true
        }
      }
    }
  }
];
const pageConfigGlobalSerialized = {
  configValuesSerialized: {}
};
const pageFilesLazyIsomorph1 = /* @__PURE__ */ Object.assign({});
const pageFilesLazyIsomorph = { ...pageFilesLazyIsomorph1 };
pageFilesLazy[".page"] = pageFilesLazyIsomorph;
const pageFilesLazyServer1 = /* @__PURE__ */ Object.assign({});
const pageFilesLazyServer = { ...pageFilesLazyServer1 };
pageFilesLazy[".page.server"] = pageFilesLazyServer;
const pageFilesEagerRoute1 = /* @__PURE__ */ Object.assign({});
const pageFilesEagerRoute = { ...pageFilesEagerRoute1 };
pageFilesEager[".page.route"] = pageFilesEagerRoute;
const pageFilesExportNamesEagerClient1 = /* @__PURE__ */ Object.assign({});
const pageFilesExportNamesEagerClient = { ...pageFilesExportNamesEagerClient1 };
pageFilesExportNamesEager[".page.client"] = pageFilesExportNamesEagerClient;
const virtualFileExportsGlobalEntry = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  neverLoaded,
  pageConfigGlobalSerialized,
  pageConfigsSerialized,
  pageFilesEager,
  pageFilesExportNamesEager,
  pageFilesExportNamesLazy,
  pageFilesLazy,
  pageFilesList
}, Symbol.toStringTag, { value: "Module" }));
{
  const assetsManifest = {
  "_chunk-Bd_VA-uF.js": {
    "file": "assets/chunks/chunk-Bd_VA-uF.js",
    "name": "useData",
    "imports": [
      "_chunk-HfU0-A1h.js"
    ]
  },
  "_chunk-D3MKjcvV.js": {
    "file": "assets/chunks/chunk-D3MKjcvV.js",
    "name": "execHook"
  },
  "_chunk-HfU0-A1h.js": {
    "file": "assets/chunks/chunk-HfU0-A1h.js",
    "name": "Loading",
    "imports": [
      "_chunk-D3MKjcvV.js"
    ],
    "css": [
      "assets/static/pages_Layout-69d9ce51.P_Ffx517.css"
    ],
    "assets": [
      "assets/static/logo.DLJJsk-H.svg"
    ]
  },
  "_pages_Layout-69d9ce51.P_Ffx517.css": {
    "file": "assets/static/pages_Layout-69d9ce51.P_Ffx517.css",
    "src": "_pages_Layout-69d9ce51.P_Ffx517.css"
  },
  "assets/logo.svg": {
    "file": "assets/static/logo.DLJJsk-H.svg",
    "src": "assets/logo.svg"
  },
  "node_modules/vike/dist/esm/client/runtime-client-routing/entry.js": {
    "file": "assets/entries/entry-client-routing.CFM3Cwki.js",
    "name": "entries/entry-client-routing",
    "src": "node_modules/vike/dist/esm/client/runtime-client-routing/entry.js",
    "isEntry": true,
    "imports": [
      "_chunk-D3MKjcvV.js"
    ],
    "dynamicImports": [
      "virtual:vike:page-entry:client:/pages/_error",
      "virtual:vike:page-entry:client:/pages/index",
      "virtual:vike:page-entry:client:/pages/star-wars/@id",
      "virtual:vike:page-entry:client:/pages/star-wars/index",
      "virtual:vike:page-entry:client:/pages/todo"
    ]
  },
  "virtual:vike:page-entry:client:/pages/_error": {
    "file": "assets/entries/pages_error.BxdzBuKA.js",
    "name": "entries/pages/_error",
    "src": "virtual:vike:page-entry:client:/pages/_error",
    "isEntry": true,
    "isDynamicEntry": true,
    "imports": [
      "_chunk-HfU0-A1h.js",
      "_chunk-D3MKjcvV.js"
    ],
    "css": [
      "assets/static/pages_Layout-69d9ce51.P_Ffx517.css"
    ]
  },
  "virtual:vike:page-entry:client:/pages/index": {
    "file": "assets/entries/pages_index.Bltt3fNj.js",
    "name": "entries/pages/index",
    "src": "virtual:vike:page-entry:client:/pages/index",
    "isEntry": true,
    "isDynamicEntry": true,
    "imports": [
      "_chunk-HfU0-A1h.js",
      "_chunk-D3MKjcvV.js"
    ],
    "css": [
      "assets/static/pages_Layout-69d9ce51.P_Ffx517.css"
    ]
  },
  "virtual:vike:page-entry:client:/pages/star-wars/@id": {
    "file": "assets/entries/pages_star-wars_-id.BN00n8jU.js",
    "name": "entries/pages/star-wars/@id",
    "src": "virtual:vike:page-entry:client:/pages/star-wars/@id",
    "isEntry": true,
    "isDynamicEntry": true,
    "imports": [
      "_chunk-HfU0-A1h.js",
      "_chunk-Bd_VA-uF.js",
      "_chunk-D3MKjcvV.js"
    ],
    "css": [
      "assets/static/pages_Layout-69d9ce51.P_Ffx517.css"
    ]
  },
  "virtual:vike:page-entry:client:/pages/star-wars/index": {
    "file": "assets/entries/pages_star-wars_index.CxMsOYN4.js",
    "name": "entries/pages/star-wars/index",
    "src": "virtual:vike:page-entry:client:/pages/star-wars/index",
    "isEntry": true,
    "isDynamicEntry": true,
    "imports": [
      "_chunk-HfU0-A1h.js",
      "_chunk-Bd_VA-uF.js",
      "_chunk-D3MKjcvV.js"
    ],
    "css": [
      "assets/static/pages_Layout-69d9ce51.P_Ffx517.css"
    ]
  },
  "virtual:vike:page-entry:client:/pages/todo": {
    "file": "assets/entries/pages_todo.4EgNAOwD.js",
    "name": "entries/pages/todo",
    "src": "virtual:vike:page-entry:client:/pages/todo",
    "isEntry": true,
    "isDynamicEntry": true,
    "imports": [
      "_chunk-HfU0-A1h.js",
      "_chunk-Bd_VA-uF.js",
      "_chunk-D3MKjcvV.js"
    ],
    "css": [
      "assets/static/pages_Layout-69d9ce51.P_Ffx517.css"
    ]
  }
};
  const buildInfo = {
    "versionAtBuildTime": "0.4.247",
    "usesClientRouter": false,
    "viteConfigRuntime": {
      "root": "C:/Users/gladk/my-clicker",
      "build": {
        "outDir": "C:/Users/gladk/my-clicker/dist/"
      },
      "_baseViteOriginal": "/__UNSET__",
      "vitePluginServerEntry": {}
    }
  };
  setGlobalContext_prodBuildEntry({
    virtualFileExportsGlobalEntry,
    assetsManifest,
    buildInfo
  });
}
