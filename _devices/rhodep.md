---
codename: rhodep
name: "Moto G82 5G"
aka: ["Moto G71s"]
vendor: Motorola
common: sm6375
platform: sm6375
soc: "Snapdragon 695"
android: 17
order: 22
maintained: true

roms:
  - name: Evolution X
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g82-5g-moto-g71s-rhodep.4808884/
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    type: test
    android: 17
    version: "24.0"
    status: active
    date: 2026-12-27
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261227-UNOFFICIAL-rhodep/lineage-24.0-20261227-UNOFFICIAL-rhodep.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-24.0-20261227-UNOFFICIAL-rhodep
    sha256: "6b96d665c4e6ca8b00e2170c58385448e38f2c280ba9d8a3b710680ead90b2c9"
    filesize: "1.47 GB"
    security_patch: December 2026
    gapps: true
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g82-5g-moto-g71s-rhodep.4808884/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261227-UNOFFICIAL-rhodep/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261227-UNOFFICIAL-rhodep/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261227-UNOFFICIAL-rhodep/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261227-UNOFFICIAL-rhodep/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261227-UNOFFICIAL-rhodep/vendor_boot.img
    notes: "Test build: December 2026 security patch, SELinux enforcing, GApps (MindTheGapps) included, Linux kernel 5.4.302, ext4 filesystem and minimum and peak refresh rate options in Settings. Also reworked SurfaceFlinger props, audio props aligned with stock, Moto NN calibration for handset VoIP calls, odm partition, dalvik heap and LMKD settings per RAM variant and Moto Camera 4 built from prebuilt source."
    notes_es: "Build de prueba: parche de seguridad de diciembre de 2026, SELinux enforcing, GApps (MindTheGapps) incluidas, kernel Linux 5.4.302, sistema de archivos ext4 y opciones de tasa de refresco mínima y máxima en Ajustes. Además: props de SurfaceFlinger reorganizadas, props de audio alineadas con las de stock, calibración Moto NN para llamadas VoIP por el auricular, partición odm, ajustes de dalvik heap y LMKD según la variante de RAM y Moto Camera 4 compilada desde prebuilts."
  - name: Evolution X
    android: 15
    version: "10.9"
    status: discontinued
    date: 2025-09-20
    download: https://cdn.evolution-x.org/rhodep/15/EvolutionX-15.0-20250920-rhodep-10.9-Official.zip
    sha256: "3c1a6648a9a072f21a8244757e918b31203d51c7fe335529d2b625ec34e7789b"
    filesize: "2.49 GB"
    forum: https://xdaforums.com/t/rom-15-official-evolution-x-v10-9-for-moto-g82-5g-g71s-rhodep-20250920.4760466/
    files:
      - name: boot.img
        url: https://cdn.evolution-x.org/rhodep/15/boot/boot.img
      - name: dtbo.img
        url: https://cdn.evolution-x.org/rhodep/15/dtbo/dtbo.img
      - name: vbmeta.img
        url: https://cdn.evolution-x.org/rhodep/15/vbmeta/vbmeta.img
      - name: vbmeta_system.img
        url: https://cdn.evolution-x.org/rhodep/15/vbmeta_system/vbmeta_system.img
      - name: vendor_boot.img
        url: https://cdn.evolution-x.org/rhodep/15/vendor_boot/vendor_boot.img
    notes: "Last official Evolution X build for Android 15. No longer updated."
    notes_es: "Última build oficial de Evolution X para Android 15. Ya no se actualiza."
  - name: LineageOS
    archived: true
    android: 16
    version: "23.2"
    status: discontinued
    date: 2026-10-04
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261004-nightly-rhodep-signed/lineage-23.2-20261004-nightly-rhodep-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-23.2-20261004-nightly-rhodep-signed
    sha256: "4702e23dec6de1c57a36a0fd4b94ceb0968b7f3cd36ecc0ed6e186a55c0d464d"
    filesize: "1.09 GB"
    security_patch: September 2026
    gapps: false
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g82-5g-moto-g71s-rhodep.4808884/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261004-nightly-rhodep-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261004-nightly-rhodep-signed/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261004-nightly-rhodep-signed/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261004-nightly-rhodep-signed/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261004-nightly-rhodep-signed/vendor_boot.img
    notes: "Last official LineageOS 23.2 nightly build (signed): September 2026 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 23.2 (firmada): parche de seguridad de septiembre de 2026, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
  - name: LineageOS
    archived: true
    android: 15
    version: "22.2"
    status: discontinued
    date: 2025-10-05
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251005-nightly-rhodep-signed/lineage-22.2-20251005-nightly-rhodep-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-22.2-20251005-nightly-rhodep-signed
    sha256: "2f13d74260add9b6627567feb9a30876253c99a653527709c42ef1c9316af26a"
    filesize: "1.03 GB"
    security_patch: September 2025
    gapps: false
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g82-5g-moto-g71s-rhodep.4808884/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251005-nightly-rhodep-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251005-nightly-rhodep-signed/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251005-nightly-rhodep-signed/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251005-nightly-rhodep-signed/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251005-nightly-rhodep-signed/vendor_boot.img
    notes: "Last official LineageOS 22.2 nightly build (signed): September 2025 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 22.2 (firmada): parche de seguridad de septiembre de 2025, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
---
