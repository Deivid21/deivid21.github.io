---
codename: capri
name: "Moto G10"
aka: ["Moto G10 Power", "Lenovo K13 Note"]
vendor: Motorola
common: sm6225
platform: sm4250
soc: "Snapdragon 460"
android: 17
order: 13
maintained: true

roms:
  - name: Evolution X
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g10-moto-g10-power-capri.4733239/
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    type: test
    android: 17
    version: "24.0"
    status: active
    date: 2026-12-26
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-capri/lineage-24.0-20261226-UNOFFICIAL-capri.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-24.0-20261226-UNOFFICIAL-capri
    sha256: "50ca0039c43ed0ae261b5d9c98b82488e8138fa0ac9eb35a1ef9676a81f603a1"
    filesize: "1.43 GB"
    security_patch: December 2026
    gapps: true
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g10-moto-g10-power-capri.4733239/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-capri/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-capri/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-capri/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-capri/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-capri/vendor_boot.img
    notes: "Test build: December 2026 security patch, SELinux enforcing, GApps (MindTheGapps) included, Linux kernel 4.19.325-cip137 and ext4 filesystem. Also reworked SurfaceFlinger props, odm partition, dalvik heap and LMKD settings per RAM variant, blurs available (off by default) and Moto Camera 4 built from prebuilt source."
    notes_es: "Build de prueba: parche de seguridad de diciembre de 2026, SELinux enforcing, GApps (MindTheGapps) incluidas, kernel Linux 4.19.325-cip137 y sistema de archivos ext4. Además: props de SurfaceFlinger reorganizadas, partición odm, ajustes de dalvik heap y LMKD según la variante de RAM, blurs disponibles (desactivados por defecto) y Moto Camera 4 compilada desde prebuilts."
  - name: Evolution X
    android: 15
    version: "10.9"
    status: discontinued
    date: 2025-09-14
    download: https://cdn.evolution-x.org/capri/15/EvolutionX-15.0-20250914-capri-10.9-Official.zip
    sha256: "8faeb19f1c5837fc82edfd5aee348fb299b6964443286da73300202547dce235"
    filesize: "2.10 GB"
    forum: https://xdaforums.com/t/rom-15-official-evolution-x-v10-6-for-moto-g10-g10-power-capri-20250602.4741434/
    files:
      - name: boot.img
        url: https://cdn.evolution-x.org/capri/15/boot/boot.img
      - name: dtbo.img
        url: https://cdn.evolution-x.org/capri/15/dtbo/dtbo.img
      - name: vbmeta.img
        url: https://cdn.evolution-x.org/capri/15/vbmeta/vbmeta.img
      - name: vbmeta_system.img
        url: https://cdn.evolution-x.org/capri/15/vbmeta_system/vbmeta_system.img
      - name: vendor_boot.img
        url: https://cdn.evolution-x.org/capri/15/vendor_boot/vendor_boot.img
    notes: "Last official Evolution X build for Android 15. No longer updated."
    notes_es: "Última build oficial de Evolution X para Android 15. Ya no se actualiza."
  - name: LineageOS
    archived: true
    android: 16
    version: "23.2"
    status: discontinued
    date: 2026-10-08
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261008-nightly-capri-signed/lineage-23.2-20261008-nightly-capri-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-23.2-20261008-nightly-capri-signed
    sha256: "932cd8826f79e2d8d9d31fa2422f9880711e39c624c25adb21f0132718241abe"
    filesize: "1.03 GB"
    security_patch: September 2026
    gapps: false
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g10-moto-g10-power-capri.4733239/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261008-nightly-capri-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261008-nightly-capri-signed/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261008-nightly-capri-signed/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261008-nightly-capri-signed/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261008-nightly-capri-signed/vendor_boot.img
    notes: "Last official LineageOS 23.2 nightly build (signed): September 2026 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 23.2 (firmada): parche de seguridad de septiembre de 2026, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
  - name: LineageOS
    archived: true
    android: 15
    version: "22.2"
    status: discontinued
    date: 2025-10-09
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251009-nightly-capri-signed/lineage-22.2-20251009-nightly-capri-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-22.2-20251009-nightly-capri-signed
    sha256: "b3ed21fba1cf2a9f4a318e39940bce209f1498fef0fcccac39a1c5928610bbbd"
    filesize: "0.96 GB"
    security_patch: October 2025
    gapps: false
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g10-moto-g10-power-capri.4733239/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251009-nightly-capri-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251009-nightly-capri-signed/dtbo.img
      - name: super_empty.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251009-nightly-capri-signed/super_empty.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251009-nightly-capri-signed/vbmeta.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251009-nightly-capri-signed/vendor_boot.img
    notes: "Last official LineageOS 22.2 nightly build (signed): October 2025 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 22.2 (firmada): parche de seguridad de octubre de 2025, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
  - name: Infinity X
    type: unofficial
    archived: true
    android: 15
    version: "2.7"
    status: discontinued
    date: 2025-04-25
    download: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-capri-20250425-1437-GAPPS-UNOFFICIAL/Project_Infinity-X-2.7-capri-20250425-1437-GAPPS-UNOFFICIAL.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/Project_Infinity-X-2.7-capri-20250425-1437-GAPPS-UNOFFICIAL
    filesize: "1.92 GB"
    security_patch: April 2025
    gapps: true
    forum: https://xdaforums.com/t/rom-15-unofficial-project-infinity-x-v2-7-for-moto-g10-g10-power-capri-20250425.4733253/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-capri-20250425-1437-GAPPS-UNOFFICIAL/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-capri-20250425-1437-GAPPS-UNOFFICIAL/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-capri-20250425-1437-GAPPS-UNOFFICIAL/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-capri-20250425-1437-GAPPS-UNOFFICIAL/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-capri-20250425-1437-GAPPS-UNOFFICIAL/vendor_boot.img
    notes: "Unofficial build: SELinux enforcing, Linux kernel 4.19.325, signed with release keys. No longer updated."
    notes_es: "Build no oficial: SELinux enforcing, kernel Linux 4.19.325, firmada con release keys. Ya no se actualiza."
  - name: LineageOS
    type: unofficial
    archived: true
    android: 14
    version: "21.0"
    status: discontinued
    date: 2025-03-08
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250308-UNOFFICIAL-capri/lineage-21.0-20250308-UNOFFICIAL-capri.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-21.0-20250308-UNOFFICIAL-capri
    filesize: "1.49 GB"
    security_patch: February 2025
    gapps: true
    forum: https://xdaforums.com/t/rom-unofficial-lineageos-21-0-for-moto-g10-g10-power-caprip-20250308.4723644/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250308-UNOFFICIAL-capri/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250308-UNOFFICIAL-capri/dtbo.img
      - name: super_empty.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250308-UNOFFICIAL-capri/super_empty.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250308-UNOFFICIAL-capri/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250308-UNOFFICIAL-capri/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250308-UNOFFICIAL-capri/vendor_boot.img
    notes: "Unofficial build: SELinux enforcing, Linux kernel 4.19.325, signed with dev-keys. No longer updated."
    notes_es: "Build no oficial: SELinux enforcing, kernel Linux 4.19.325, firmada con dev-keys. Ya no se actualiza."
---
