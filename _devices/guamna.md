---
codename: guamna
name: "Moto G Play 2021"
vendor: Motorola
common: sm6225
platform: sm4250
soc: "Snapdragon 460"
android: 17
order: 11
maintained: true

roms:
  - name: Evolution X
    released: false
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g-play-2021-guamna.4800732/
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    type: test
    android: 17
    version: "24.0"
    status: active
    date: 2026-12-26
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-guamna/lineage-24.0-20261226-UNOFFICIAL-guamna.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-24.0-20261226-UNOFFICIAL-guamna
    sha256: "55625edcda253028b7624beaa0a7dc543f9faf7394fe35c33534175ebedf017e"
    filesize: "1.44 GB"
    security_patch: December 2026
    gapps: true
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g-play-2021-guamna.4800732/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-guamna/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-guamna/dtbo.img
      - name: recovery.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-guamna/recovery.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-guamna/vbmeta.img
    notes: "Test build: December 2026 security patch, SELinux enforcing, GApps (MindTheGapps) included, Linux kernel 4.19.325-cip137 and ext4 filesystem. Also reworked SurfaceFlinger props, odm partition, dalvik heap and LMKD settings per RAM variant, blurs available (off by default) and Moto Camera 4 built from prebuilt source."
    notes_es: "Build de prueba: parche de seguridad de diciembre de 2026, SELinux enforcing, GApps (MindTheGapps) incluidas, kernel Linux 4.19.325-cip137 y sistema de archivos ext4. Además: props de SurfaceFlinger reorganizadas, partición odm, ajustes de dalvik heap y LMKD según la variante de RAM, blurs disponibles (desactivados por defecto) y Moto Camera 4 compilada desde prebuilts."
  - name: LineageOS
    type: unofficial
    id: lineageos-test-a16      # keeps the links already shared
    archived: true
    android: 16
    version: "23.2"
    status: discontinued
    date: 2026-09-04
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20260904-UNOFFICIAL-guamna/lineage-23.2-20260904-UNOFFICIAL-guamna.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-23.2-20260904-UNOFFICIAL-guamna
    sha256: "540205d568257ceb01e3397c5fea4679947495295c13f0b05f2cbdba7818a694"
    filesize: "1.00 GB"
    security_patch: August 2026
    gapps: false
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g-play-2021-guamna.4800732/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20260904-UNOFFICIAL-guamna/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20260904-UNOFFICIAL-guamna/dtbo.img
      - name: recovery.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20260904-UNOFFICIAL-guamna/recovery.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20260904-UNOFFICIAL-guamna/vbmeta.img
    notes: "Initial LineageOS 23.2 build: August 2026 security patch, SELinux enforcing, Linux kernel 4.19.325-cip135. No longer updated."
    notes_es: "Primera build de LineageOS 23.2: parche de seguridad de agosto de 2026, SELinux enforcing, kernel Linux 4.19.325-cip135. Ya no se actualiza."
---
