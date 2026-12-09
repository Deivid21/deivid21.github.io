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
    date: 2026-12-08
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261208-UNOFFICIAL-corfur/lineage-24.0-20261208-UNOFFICIAL-corfur.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-24.0-20261208-UNOFFICIAL-corfur
    sha256: "14ce79b4a4b469096d8f3c996dfa69f2669c2a72dddb0a5a03f3b13056c0817d"
    filesize: "1.49 GB"
    security_patch: December 2026
    gapps: true
    forum: https://xdaforums.com/t/rom-17-unofficial-lineageos-24-0-for-moto-g71-5g-corfur.4810757/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261208-UNOFFICIAL-corfur/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261208-UNOFFICIAL-corfur/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261208-UNOFFICIAL-corfur/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261208-UNOFFICIAL-corfur/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261208-UNOFFICIAL-corfur/vendor_boot.img
    notes: "Test build: December 2026 security patch, SELinux enforcing, GApps (MindTheGapps) included, Linux kernel 5.4.302, fixes for the battery percentage not updating and for the screen sometimes staying black and not turning off properly after locking. Also reworked SurfaceFlinger props, odm partition, dalvik heap and LMKD settings per RAM variant and Moto Camera 4 built from prebuilt source."
    notes_es: "Build de prueba: parche de seguridad de diciembre de 2026, SELinux enforcing, GApps (MindTheGapps) incluidas, kernel Linux 5.4.302, arreglos para el porcentaje de batería que no se actualizaba y para la pantalla que a veces quedaba en negro y no se apagaba bien al bloquear. Además props de SurfaceFlinger reorganizadas, partición odm, ajustes de dalvik heap y LMKD según la RAM y Moto Camera 4 compilada desde prebuilts."
---
