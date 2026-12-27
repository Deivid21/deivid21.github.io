---
codename: bangkk
name: "Moto G84 5G"
vendor: Motorola
common: sm6375
platform: sm6375
soc: "Snapdragon 695"
android: 17
order: 28
maintained: true

roms:
  - name: Evolution X
    released: false
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g84-5g-bangkk.4808938/
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    type: test
    android: 17
    version: "24.0"
    status: active
    date: 2026-12-26
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-bangkk/lineage-24.0-20261226-UNOFFICIAL-bangkk.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-24.0-20261226-UNOFFICIAL-bangkk
    sha256: "444c4ca348ad47dbbd3d176970998ab3a2c8905284d7047fbf969c47c4cc42ed"
    filesize: "1.58 GB"
    security_patch: December 2026
    gapps: true
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g84-5g-bangkk.4808938/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-bangkk/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-bangkk/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-bangkk/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-bangkk/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-bangkk/vendor_boot.img
    notes: "Test build: December 2026 security patch, SELinux enforcing, GApps (MindTheGapps) included, Linux kernel 5.4.302, ext4 filesystem, a fix for the screen sometimes staying black and not turning off properly after locking and minimum and peak refresh rate options in Settings. Also reworked SurfaceFlinger props, audio props aligned with stock, Moto NN calibration for handset VoIP calls, odm partition, dalvik heap and LMKD settings per RAM variant and Moto Camera 4 built from prebuilt source."
    notes_es: "Build de prueba: parche de seguridad de diciembre de 2026, SELinux enforcing, GApps (MindTheGapps) incluidas, kernel Linux 5.4.302, sistema de archivos ext4, corrección de la pantalla que a veces quedaba en negro y no se apagaba bien al bloquear y opciones de tasa de refresco mínima y máxima en Ajustes. Además: props de SurfaceFlinger reorganizadas, props de audio alineadas con las de stock, calibración Moto NN para llamadas VoIP por el auricular, partición odm, ajustes de dalvik heap y LMKD según la variante de RAM y Moto Camera 4 compilada desde prebuilts."
  - name: Evolution X
    android: 15
    version: "10.9"
    status: discontinued
    date: 2025-09-21
    download: https://cdn.evolution-x.org/bangkk/15/EvolutionX-15.0-20250921-bangkk-10.9-Official.zip
    sha256: "e70e949713547fef600cf819a12faa4ca1a746d70341c1d91dbe2d011bb2d3db"
    filesize: "2.55 GB"
    forum: https://xdaforums.com/t/rom-15-official-evolution-x-v10-9-for-moto-g84-5g-bangkk-20250921.4760459/
    files:
      - name: boot.img
        url: https://cdn.evolution-x.org/bangkk/15/boot/boot.img
      - name: dtbo.img
        url: https://cdn.evolution-x.org/bangkk/15/dtbo/dtbo.img
      - name: vbmeta.img
        url: https://cdn.evolution-x.org/bangkk/15/vbmeta/vbmeta.img
      - name: vbmeta_system.img
        url: https://cdn.evolution-x.org/bangkk/15/vbmeta_system/vbmeta_system.img
      - name: vendor_boot.img
        url: https://cdn.evolution-x.org/bangkk/15/vendor_boot/vendor_boot.img
    notes: "Last official Evolution X build for Android 15. No longer updated."
    notes_es: "Última build oficial de Evolution X para Android 15. Ya no se actualiza."
  - name: LineageOS
    archived: true
    android: 16
    version: "23.2"
    status: discontinued
    date: 2026-10-09
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261009-nightly-bangkk-signed/lineage-23.2-20261009-nightly-bangkk-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-23.2-20261009-nightly-bangkk-signed
    sha256: "9749754aaf7dca4f7cf12f1bc9785531b9c55cb5979104b94630be730b7afcdc"
    filesize: "1.12 GB"
    security_patch: October 2026
    gapps: false
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g84-5g-bangkk.4808938/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261009-nightly-bangkk-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261009-nightly-bangkk-signed/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261009-nightly-bangkk-signed/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261009-nightly-bangkk-signed/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261009-nightly-bangkk-signed/vendor_boot.img
    notes: "Last official LineageOS 23.2 nightly build (signed): October 2026 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 23.2 (firmada): parche de seguridad de octubre de 2026, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
  - name: LineageOS
    archived: true
    android: 15
    version: "22.2"
    status: discontinued
    date: 2025-10-10
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251010-nightly-bangkk-signed/lineage-22.2-20251010-nightly-bangkk-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-22.2-20251010-nightly-bangkk-signed
    sha256: "f09d64a8441535dc7922bfec8afb89b279f9b60fbaf6b5fd00ac108bccbabf07"
    filesize: "1.06 GB"
    security_patch: October 2025
    gapps: false
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g84-5g-bangkk.4808938/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251010-nightly-bangkk-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251010-nightly-bangkk-signed/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251010-nightly-bangkk-signed/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251010-nightly-bangkk-signed/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251010-nightly-bangkk-signed/vendor_boot.img
    notes: "Last official LineageOS 22.2 nightly build (signed): October 2025 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 22.2 (firmada): parche de seguridad de octubre de 2025, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
---
