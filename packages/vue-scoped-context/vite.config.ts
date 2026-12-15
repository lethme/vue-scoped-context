import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

export default defineConfig({
    plugins: [
        {
            name: 'preserve-devtools-development-flag',
            enforce: 'pre',
            transform(code, id) {
                if (!id.replaceAll('\\', '/').endsWith('/src/devtools/plugin.ts')) {
                    return;
                }

                return code.replace(
                    /__DEV__(\s*\|\|\s*\(typeof __VUE_PROD_DEVTOOLS__)/,
                    '(process.env.NODE_ENV !== "production")$1',
                );
            },
        },
        dts({
            entryRoot: 'src',
            insertTypesEntry: true,
            rollupTypes: true,
        }),
    ],
    build: {
        lib: {
            entry: {
                index: 'src/index.ts',
                devtools: 'src/devtools/index.ts',
            },
            formats: ['es', 'cjs'],
            fileName: (format, entryName) => {
                const extension = format === 'es' ? 'js' : 'cjs';

                return `${entryName}.${extension}`;
            },
        },
        rollupOptions: {
            external: ['vue', '@vue/devtools-api'],
        },
    },
});
