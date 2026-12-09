---
codename: denver
name: "Moto G Stylus 5G"
vendor: Motorola
common: sm6375
platform: sm4350
soc: "Snapdragon 480"
android: 17
order: 16
maintained: true

roms:
  - name: Evolution X
    released: false
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    forum: https://xdaforums.com/t/rom-17-0-unofficial-lineageos-24-for-motorola-moto-g-stylus-5g-denver.4803209/
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    type: test
    android: 17
    version: "24.0"
    status: active
    date: 2026-12-09
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261209-UNOFFICIAL-denver/lineage-24.0-20261209-UNOFFICIAL-denver.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-24.0-20261209-UNOFFICIAL-denver
    sha256: "d804ac44184284419c9362e288034643772c73580a6451d11a1aba62fc9316cf"
    filesize: "1.47 GB"
    security_patch: December 2026
    gapps: true
    forum: https://xdaforums.com/t/rom-17-0-unofficial-lineageos-24-for-motorola-moto-g-stylus-5g-denver.4803209/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261209-UNOFFICIAL-denver/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261209-UNOFFICIAL-denver/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261209-UNOFFICIAL-denver/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261209-UNOFFICIAL-denver/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261209-UNOFFICIAL-denver/vendor_boot.img
    notes: "Test build: December 2026 security patch, SELinux enforcing, GApps (MindTheGapps) included, Linux kernel 5.4.302 and ext4 filesystem. Also reworked SurfaceFlinger props, odm partition, dalvik heap and LMKD settings per RAM variant and Moto Camera 4 built from prebuilt source."
    notes_es: "Build de prueba: parche de seguridad de diciembre de 2026, SELinux enforcing, GApps (MindTheGapps) incluidas, kernel Linux 5.4.302 y sistema de archivos ext4. Además props de SurfaceFlinger reorganizadas, partición odm, ajustes de dalvik heap y LMKD según la RAM y Moto Camera 4 compilada desde prebuilts."
  - name: LineageOS
    archived: true
    android: 16
    version: "23.2"
    status: discontinued
    date: 2026-10-08
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261008-nightly-denver-signed/lineage-23.2-20261008-nightly-denver-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-23.2-20261008-nightly-denver-signed
    sha256: "a02559f5199c57228ec6e8a6172142bdfea4ea1e87a4444dddc807110d297867"
    filesize: "1.06 GB"
    security_patch: September 2026
    gapps: false
    forum: https://xdaforums.com/t/rom-17-0-unofficial-lineageos-24-for-motorola-moto-g-stylus-5g-denver.4803209/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261008-nightly-denver-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261008-nightly-denver-signed/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261008-nightly-denver-signed/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261008-nightly-denver-signed/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261008-nightly-denver-signed/vendor_boot.img
    notes: "Last official LineageOS 23.2 nightly build (signed): September 2026 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 23.2 (firmada): parche de seguridad de septiembre de 2026, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
  - name: LineageOS
    archived: true
    android: 15
    version: "22.2"
    status: discontinued
    date: 2025-10-09
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251009-nightly-denver-signed/lineage-22.2-20251009-nightly-denver-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-22.2-20251009-nightly-denver-signed
    sha256: "b453a5f01eae588f148311db987682e8816f991b3a670aeb37fd6b7df3b4e551"
    filesize: "1.00 GB"
    security_patch: October 2025
    gapps: false
    forum: https://xdaforums.com/t/rom-17-0-unofficial-lineageos-24-for-motorola-moto-g-stylus-5g-denver.4803209/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251009-nightly-denver-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251009-nightly-denver-signed/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251009-nightly-denver-signed/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251009-nightly-denver-signed/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251009-nightly-denver-signed/vendor_boot.img
    notes: "Last official LineageOS 22.2 nightly build (signed): October 2025 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 22.2 (firmada): parche de seguridad de octubre de 2025, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
---
