---
codename: ibiza
name: "Moto G50"
vendor: Motorola
common: sm6375
platform: sm4350
soc: "Snapdragon 480"
android: 17
order: 53
maintainer: "Onelots"

roms:
  - name: LineageOS
    forum: https://xdaforums.com/t/rom-official-ibiza-lineageos.4792889/
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    type: test
    android: 17
    version: "24.0"
    status: active
    date: 2026-12-27
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261227-UNOFFICIAL-ibiza/lineage-24.0-20261227-UNOFFICIAL-ibiza.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-24.0-20261227-UNOFFICIAL-ibiza
    sha256: "435ef8edd1ae659de77eaf15ca3b16fb1ffcc5b2dc9e0c9f91ef32dfe304aa6e"
    filesize: "1.47 GB"
    security_patch: December 2026
    gapps: true
    forum: https://xdaforums.com/t/rom-official-ibiza-lineageos.4792889/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261227-UNOFFICIAL-ibiza/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261227-UNOFFICIAL-ibiza/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261227-UNOFFICIAL-ibiza/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261227-UNOFFICIAL-ibiza/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261227-UNOFFICIAL-ibiza/vendor_boot.img
    notes: "Testing needed: double tap to wake on Chipone and Novatek panels. Please report whether it works and which panel your device has. Test build: December 2026 security patch, SELinux enforcing, GApps (MindTheGapps) included, Linux kernel 5.4.302, ext4 filesystem, fingerprint swipe gesture and minimum and peak refresh rate options in Settings. Also reworked SurfaceFlinger props, audio props aligned with stock, AW882xx voice profile for speaker calls, stock dual-mic Fluence for handset VoIP calls, odm partition, dalvik heap and LMKD settings per RAM variant and Moto Camera 4 built from prebuilt source."
    notes_es: "Se necesitan pruebas: doble toque para despertar en paneles Chipone y Novatek. Cuéntame si funciona y qué panel tiene tu equipo. Build de prueba: parche de seguridad de diciembre de 2026, SELinux enforcing, GApps (MindTheGapps) incluidas, kernel Linux 5.4.302, sistema de archivos ext4, gesto de deslizar en el lector de huellas y opciones de tasa de refresco mínima y máxima en Ajustes. Además: props de SurfaceFlinger reorganizadas, props de audio alineadas con las de stock, perfil de voz AW882xx para llamadas en altavoz, Fluence de doble micrófono de stock para llamadas VoIP por el auricular, partición odm, ajustes de dalvik heap y LMKD según la variante de RAM y Moto Camera 4 compilada desde prebuilts."
---
