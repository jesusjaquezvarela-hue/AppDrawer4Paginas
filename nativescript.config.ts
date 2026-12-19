import { NativeScriptConfig } from '@nativescript/core';

export default {
  id: 'org.nativescript.AppDrawer4Paginas',
  appPath: 'src',
  appResourcesPath: 'App_Resources',
  android: {
    v8Flags: '--expose_gc',
    markingMode: 'none'
  }
} as NativeScriptConfig;