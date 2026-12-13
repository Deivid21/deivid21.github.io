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
    date: 2026-12-13
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261213-UNOFFICIAL-corfur/lineage-24.0-20261213-UNOFFICIAL-corfur.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-24.0-20261213-UNOFFICIAL-corfur
    sha256: "3354c5a885f67e11fe80486b59a12670111620a9a5627e8ea215175dbaeae8cb"
    filesize: "1.49 GB"
    security_patch: December 2026
    gapps: true
    forum: https://xdaforums.com/t/rom-17-unofficial-lineageos-24-0-for-moto-g71-5g-corfur.4810757/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261213-UNOFFICIAL-corfur/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261213-UNOFFICIAL-corfur/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261213-UNOFFICIAL-corfur/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261213-UNOFFICIAL-corfur/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261213-UNOFFICIAL-corfur/vendor_boot.img
    notes: "Test build: December 2026 security patch, SELinux enforcing, GApps (MindTheGapps) included, Linux kernel 5.4.302, ext4 filesystem and a fix for double tap to wake (now using the moto_ext sensor). Also reworked SurfaceFlinger props, odm partition, dalvik heap and LMKD settings per RAM variant and Moto Camera 4 built from prebuilt source."
    notes_es: "Build de prueba: parche de seguridad de diciembre de 2026, SELinux enforcing, GApps (MindTheGapps) incluidas, kernel Linux 5.4.302, sistema de archivos ext4 y un arreglo para el doble toque para despertar (ahora usa el sensor moto_ext). Además props de SurfaceFlinger reorganizadas, partición odm, ajustes de dalvik heap y LMKD según la RAM y Moto Camera 4 compilada desde prebuilts."
---
