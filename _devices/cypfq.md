---
codename: cypfq
name: "Moto G51 5G"
vendor: Motorola
common: sm6375
platform: sm4350
soc: "Snapdragon 480+"
android: 17
order: 18
maintained: true

roms:
  - name: Evolution X
    released: false
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    released: false
    forum: https://xdaforums.com/t/rom-17-unofficial-lineageos-24-0-for-moto-g51-5g-cypfq.4810100/
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    type: test
    android: 17
    version: "24.0"
    status: active
    date: 2026-12-13
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261213-UNOFFICIAL-cypfq/lineage-24.0-20261213-UNOFFICIAL-cypfq.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-24.0-20261213-UNOFFICIAL-cypfq
    sha256: "ac0e7b1c465d995753e4c750057538a81da9915a197f0766351a6bf552996c5b"
    filesize: "1.50 GB"
    security_patch: December 2026
    gapps: true
    forum: https://xdaforums.com/t/rom-17-unofficial-lineageos-24-0-for-moto-g51-5g-cypfq.4810100/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261213-UNOFFICIAL-cypfq/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261213-UNOFFICIAL-cypfq/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261213-UNOFFICIAL-cypfq/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261213-UNOFFICIAL-cypfq/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261213-UNOFFICIAL-cypfq/vendor_boot.img
    notes: "Test build: December 2026 security patch, SELinux enforcing, GApps (MindTheGapps) included, Linux kernel 5.4.302, ext4 filesystem and a fix for double tap to wake. Also reworked SurfaceFlinger props, odm partition, dalvik heap and LMKD settings per RAM variant and Moto Camera 4 built from prebuilt source."
    notes_es: "Build de prueba: parche de seguridad de diciembre de 2026, SELinux enforcing, GApps (MindTheGapps) incluidas, kernel Linux 5.4.302, sistema de archivos ext4 y un arreglo para el doble toque para despertar. Además props de SurfaceFlinger reorganizadas, partición odm, ajustes de dalvik heap y LMKD según la RAM y Moto Camera 4 compilada desde prebuilts."
---
