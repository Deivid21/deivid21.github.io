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
    date: 2026-11-30
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261127-UNOFFICIAL-corfur/lineage-24.0-20261130-UNOFFICIAL-corfur.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-24.0-20261127-UNOFFICIAL-corfur
    sha256: "4854623afcc90b9a877ea7c34128ff1aa8f3ea019616207b0e22bd7078beeeb7"
    filesize: "1.71 GB"
    security_patch: November 2026
    gapps: true
    forum: https://xdaforums.com/t/rom-17-unofficial-lineageos-24-0-for-moto-g71-5g-corfur.4810757/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261127-UNOFFICIAL-corfur/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261127-UNOFFICIAL-corfur/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261127-UNOFFICIAL-corfur/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261127-UNOFFICIAL-corfur/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261127-UNOFFICIAL-corfur/vendor_boot.img
    notes: "First test build: initial LineageOS 24.0 build with November 2026 security patch, SELinux enforcing, GApps (MindTheGapps) included, Linux kernel 5.4.302 and EROFS filesystem. Moto Camera 4 built from prebuilt source."
    notes_es: "Primera build de prueba: build inicial de LineageOS 24.0 con parche de seguridad de noviembre de 2026, SELinux enforcing, GApps (MindTheGapps) incluidas, kernel Linux 5.4.302 y sistema de archivos EROFS. Moto Camera 4 compilada desde prebuilts."
---
