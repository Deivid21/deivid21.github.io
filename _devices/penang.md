---
codename: penang
name: "Moto G53 5G"
aka: ["Moto G53j 5G", "Moto G53s 5G", "Moto G53y 5G"]
vendor: Motorola
common: sm6375
platform: sm4350
soc: "Snapdragon 480+"
android: 17
order: 26
maintained: true

roms:
  - name: Evolution X
    released: false
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    released: false
    forum: https://xdaforums.com/t/rom-17-unofficial-lineageos-24-0-for-moto-g53-5g-moto-g53j-5g-moto-g53s-5g-moto-g53y-5g-penang.4815491/
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    type: test
    android: 17
    version: "24.0"
    status: active
    date: 2026-12-28
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261228-UNOFFICIAL-penang/lineage-24.0-20261228-UNOFFICIAL-penang.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-24.0-20261228-UNOFFICIAL-penang
    sha256: "e0daa45c90ea1306194b21d391e9070f51eef2797922cc90f58a2d5cbcb82af8"
    filesize: "1.52 GB"
    security_patch: December 2026
    gapps: true
    forum: https://xdaforums.com/t/rom-17-unofficial-lineageos-24-0-for-moto-g53-5g-moto-g53j-5g-moto-g53s-5g-moto-g53y-5g-penang.4815491/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261228-UNOFFICIAL-penang/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261228-UNOFFICIAL-penang/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261228-UNOFFICIAL-penang/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261228-UNOFFICIAL-penang/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261228-UNOFFICIAL-penang/vendor_boot.img
    notes: "First LineageOS 24.0 test build: December 2026 security patch, SELinux enforcing, GApps (MindTheGapps) included, Linux kernel 5.4.302, ext4 filesystem, properties and overlays for each penang variant, blobs updated to U1TPS34.29-83-7-3-10-1-8 and minimum and peak refresh rate options in Settings. Also reworked SurfaceFlinger props, audio props aligned with stock, more sampling rates for VoIP audio, stock dual-mic Fluence for handset VoIP calls, odm partition, dalvik heap and LMKD settings per RAM variant and Moto Camera 4 built from prebuilt source."
    notes_es: "Primera build de prueba de LineageOS 24.0: parche de seguridad de diciembre de 2026, SELinux enforcing, GApps (MindTheGapps) incluidas, kernel Linux 5.4.302, sistema de archivos ext4, propiedades y overlays para cada variante de penang, blobs actualizados a U1TPS34.29-83-7-3-10-1-8 y opciones de tasa de refresco mínima y máxima en Ajustes. Además: props de SurfaceFlinger reorganizadas, props de audio alineadas con las de stock, más frecuencias de muestreo para el audio VoIP, Fluence de doble micrófono de stock para llamadas VoIP por el auricular, partición odm, ajustes de dalvik heap y LMKD según la variante de RAM y Moto Camera 4 compilada desde prebuilts."
  - name: Evolution X
    android: 15
    version: "10.9"
    status: discontinued
    date: 2025-09-21
    download: https://cdn.evolution-x.org/penang/15/EvolutionX-15.0-20250921-penang-10.9-Official.zip
    sha256: "37737fc2f41b218739e89b3d7473be79d4fb723e3c034115cd0be07d17acab7d"
    filesize: "2.54 GB"
    forum: https://xdaforums.com/t/rom-15-official-evolution-x-v10-9-for-moto-g53-5g-penang-20250921.4760465/
    files:
      - name: boot.img
        url: https://cdn.evolution-x.org/penang/15/boot/boot.img
      - name: dtbo.img
        url: https://cdn.evolution-x.org/penang/15/dtbo/dtbo.img
      - name: vbmeta.img
        url: https://cdn.evolution-x.org/penang/15/vbmeta/vbmeta.img
      - name: vbmeta_system.img
        url: https://cdn.evolution-x.org/penang/15/vbmeta_system/vbmeta_system.img
      - name: vendor_boot.img
        url: https://cdn.evolution-x.org/penang/15/vendor_boot/vendor_boot.img
    notes: "Last official Evolution X build for Android 15. No longer updated."
    notes_es: "Última build oficial de Evolution X para Android 15. Ya no se actualiza."
  - name: LineageOS
    type: unofficial
    archived: true
    android: 15
    version: "22.2"
    status: discontinued
    date: 2025-08-17
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20250817-UNOFFICIAL-penang/lineage-22.2-20250817-UNOFFICIAL-penang.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-22.2-20250817-UNOFFICIAL-penang
    sha256: "e616102e939c99a2a0a6326196f99f6940e1196eda7acdd821ee566cdcbe27f0"
    filesize: "1.02 GB"
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20250817-UNOFFICIAL-penang/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20250817-UNOFFICIAL-penang/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20250817-UNOFFICIAL-penang/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20250817-UNOFFICIAL-penang/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20250817-UNOFFICIAL-penang/vendor_boot.img
    notes: "Unofficial build. No longer updated."
    notes_es: "Build no oficial. Ya no se actualiza."
---
