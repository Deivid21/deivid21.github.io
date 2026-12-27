---
codename: corfur
name: "Moto G71 5G"
vendor: Motorola
common: sm6375
platform: sm6375
soc: "Snapdragon 695"
android: 17
order: 19
maintained: true

roms:
  - name: Evolution X
    released: false
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    released: false
    forum: https://xdaforums.com/t/rom-17-unofficial-lineageos-24-0-for-moto-g71-5g-corfur.4810757/
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    type: test
    android: 17
    version: "24.0"
    status: active
    date: 2026-12-26
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-corfur/lineage-24.0-20261226-UNOFFICIAL-corfur.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-24.0-20261226-UNOFFICIAL-corfur
    sha256: "bf340e1dd58e278cf06960d86094da883f62d8dbaec02a1f072210a65ee8cfe0"
    filesize: "1.49 GB"
    security_patch: December 2026
    gapps: true
    forum: https://xdaforums.com/t/rom-17-unofficial-lineageos-24-0-for-moto-g71-5g-corfur.4810757/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-corfur/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-corfur/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-corfur/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-corfur/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-corfur/vendor_boot.img
    notes: "Test build: December 2026 security patch, SELinux enforcing, GApps (MindTheGapps) included, Linux kernel 5.4.302, ext4 filesystem and fingerprint swipe gesture. Also reworked SurfaceFlinger props, audio props aligned with stock, AW882xx voice profile for speaker calls, stock dual-mic Fluence for handset VoIP calls, odm partition, dalvik heap and LMKD settings per RAM variant and Moto Camera 4 built from prebuilt source."
    notes_es: "Build de prueba: parche de seguridad de diciembre de 2026, SELinux enforcing, GApps (MindTheGapps) incluidas, kernel Linux 5.4.302, sistema de archivos ext4 y gesto de deslizar en el lector de huellas. Además: props de SurfaceFlinger reorganizadas, props de audio alineadas con las de stock, perfil de voz AW882xx para llamadas en altavoz, Fluence de doble micrófono de stock para llamadas VoIP por el auricular, partición odm, ajustes de dalvik heap y LMKD según la variante de RAM y Moto Camera 4 compilada desde prebuilts."
---
