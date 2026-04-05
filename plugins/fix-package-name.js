const { withDangerousMod } = require("expo/config-plugins");
const fs = require("fs");
const path = require("path");

/**
 * Expo prebuild bazen Android package adını yanlış oluşturuyor.
 * Örnek: "com.islamrehberi.ai" → "com.islamrehberiai" (son segmentler birleşik)
 * Bu plugin, Kotlin dosyalarındaki package bildirimini düzeltir.
 */
function fixPackageName(config) {
  return withDangerousMod(config, [
    "android",
    async (config) => {
      const projectRoot = config.modRequest.platformProjectRoot;
      const packageName = config.android?.package;

      if (!packageName) {
        console.warn("[fix-package-name] android.package bulunamadı, atlanıyor.");
        return config;
      }

      const packageDir = packageName.replace(/\./g, "/");
      const ktFiles = ["MainActivity.kt", "MainApplication.kt"];

      for (const file of ktFiles) {
        const filePath = path.join(
          projectRoot,
          "app/src/main/java",
          packageDir,
          file
        );

        if (fs.existsSync(filePath)) {
          let content = fs.readFileSync(filePath, "utf8");
          const oldPkg = content.match(/^package\s+(\S+)/m);

          if (oldPkg && oldPkg[1] !== packageName) {
            console.log(
              `[fix-package-name] ${file}: "${oldPkg[1]}" → "${packageName}"`
            );
            content = content.replace(
              /^package\s+\S+/m,
              `package ${packageName}`
            );
            fs.writeFileSync(filePath, content, "utf8");
          }
        }
      }

      return config;
    },
  ]);
}

module.exports = fixPackageName;
