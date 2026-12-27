---
codename: milanf
name: "Moto G Stylus 5G (2022)"
vendor: Motorola
common: sm6375
platform: sm6375
soc: "Snapdragon 695"
android: 17
order: 21
maintained: true

roms:
  - name: Evolution X
    released: false
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g-stylus-5g-2022-milanf.4808881/
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    type: test
    android: 17
    version: "24.0"
    status: active
    date: 2026-12-26
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-milanf/lineage-24.0-20261226-UNOFFICIAL-milanf.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-24.0-20261226-UNOFFICIAL-milanf
    sha256: "e93665e05c9889a8a8dc9fb255566a0e0f18c775abbfd8d776ccc1ad542290f9"
    filesize: "1.52 GB"
    security_patch: December 2026
    gapps: true
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g-stylus-5g-2022-milanf.4808881/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-milanf/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-milanf/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-milanf/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-milanf/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-milanf/vendor_boot.img
    notes: "Test build: December 2026 security patch, SELinux enforcing, GApps (MindTheGapps) included, Linux kernel 5.4.302, ext4 filesystem, a fix for the screen sometimes staying black and not turning off properly after locking and minimum and peak refresh rate options in Settings. Also reworked SurfaceFlinger props, audio props aligned with stock, Moto NN calibration for handset VoIP calls, odm partition, dalvik heap and LMKD settings per RAM variant and Moto Camera 4 built from prebuilt source."
    notes_es: "Build de prueba: parche de seguridad de diciembre de 2026, SELinux enforcing, GApps (MindTheGapps) incluidas, kernel Linux 5.4.302, sistema de archivos ext4, corrección de la pantalla que a veces quedaba en negro y no se apagaba bien al bloquear y opciones de tasa de refresco mínima y máxima en Ajustes. Además: props de SurfaceFlinger reorganizadas, props de audio alineadas con las de stock, calibración Moto NN para llamadas VoIP por el auricular, partición odm, ajustes de dalvik heap y LMKD según la variante de RAM y Moto Camera 4 compilada desde prebuilts."
  - name: LineageOS
    archived: true
    android: 16
    version: "23.2"
    status: discontinued
    date: 2026-10-08
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261008-nightly-milanf-signed/lineage-23.2-20261008-nightly-milanf-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-23.2-20261008-nightly-milanf-signed
    sha256: "0ffae8c83a64078e36b23dc279298e3826d84055f350fe4e3c9184ae29cc02f0"
    filesize: "1.09 GB"
    security_patch: September 2026
    gapps: false
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g-stylus-5g-2022-milanf.4808881/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261008-nightly-milanf-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261008-nightly-milanf-signed/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261008-nightly-milanf-signed/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261008-nightly-milanf-signed/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261008-nightly-milanf-signed/vendor_boot.img
    notes: "Last official LineageOS 23.2 nightly build (signed): September 2026 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 23.2 (firmada): parche de seguridad de septiembre de 2026, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
  - name: LineageOS
    archived: true
    android: 15
    version: "22.2"
    status: discontinued
    date: 2025-10-09
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251009-nightly-milanf-signed/lineage-22.2-20251009-nightly-milanf-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-22.2-20251009-nightly-milanf-signed
    sha256: "799b3948576b0e1c491fd52d47fee257d4903083c5d2ea591098a60e0f98047f"
    filesize: "1.03 GB"
    security_patch: October 2025
    gapps: false
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g-stylus-5g-2022-milanf.4808881/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251009-nightly-milanf-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251009-nightly-milanf-signed/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251009-nightly-milanf-signed/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251009-nightly-milanf-signed/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251009-nightly-milanf-signed/vendor_boot.img
    notes: "Last official LineageOS 22.2 nightly build (signed): October 2025 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 22.2 (firmada): parche de seguridad de octubre de 2025, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
---
