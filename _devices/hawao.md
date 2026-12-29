---
codename: hawao
name: "Moto G42"
vendor: Motorola
common: sm6225
platform: sm6225
soc: "Snapdragon 680"
android: 17
order: 24
maintained: true

roms:
  - name: Evolution X
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g42-hawao.4808043/
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    type: test
    android: 17
    version: "24.0"
    status: active
    date: 2026-12-26
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-hawao/lineage-24.0-20261226-UNOFFICIAL-hawao.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-24.0-20261226-UNOFFICIAL-hawao
    sha256: "7c1710f850b311e276905a57d6339911c8fa06619cb9c465724b48b706dace93"
    filesize: "1.44 GB"
    security_patch: December 2026
    gapps: true
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g42-hawao.4808043/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-hawao/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-hawao/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-hawao/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-hawao/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-hawao/vendor_boot.img
    notes: "Test build: December 2026 security patch, SELinux enforcing, GApps (MindTheGapps) included, Linux kernel 4.19.325-cip137, ext4 filesystem and double tap to wake support. Also reworked SurfaceFlinger props, odm partition, dalvik heap and LMKD settings per RAM variant, blurs available (off by default) and Moto Camera 4 built from prebuilt source."
    notes_es: "Build de prueba: parche de seguridad de diciembre de 2026, SELinux enforcing, GApps (MindTheGapps) incluidas, kernel Linux 4.19.325-cip137, sistema de archivos ext4 y soporte para doble toque para despertar. Además: props de SurfaceFlinger reorganizadas, partición odm, ajustes de dalvik heap y LMKD según la variante de RAM, blurs disponibles (desactivados por defecto) y Moto Camera 4 compilada desde prebuilts."
  - name: Evolution X
    android: 15
    version: "10.9"
    status: discontinued
    date: 2025-09-14
    download: https://cdn.evolution-x.org/hawao/15/EvolutionX-15.0-20250914-hawao-10.9-Official.zip
    sha256: "feb409be5617badb4c48507dad0a714fd4777a3dad43ad707603d9e599b6c635"
    filesize: "2.11 GB"
    forum: https://xdaforums.com/t/rom-15-official-evolution-x-v10-6-for-moto-g42-hawao-20250602.4741429/
    files:
      - name: boot.img
        url: https://cdn.evolution-x.org/hawao/15/boot/boot.img
      - name: dtbo.img
        url: https://cdn.evolution-x.org/hawao/15/dtbo/dtbo.img
      - name: vbmeta.img
        url: https://cdn.evolution-x.org/hawao/15/vbmeta/vbmeta.img
      - name: vbmeta_system.img
        url: https://cdn.evolution-x.org/hawao/15/vbmeta_system/vbmeta_system.img
      - name: vendor_boot.img
        url: https://cdn.evolution-x.org/hawao/15/vendor_boot/vendor_boot.img
    notes: "Last official Evolution X build for Android 15. No longer updated."
    notes_es: "Última build oficial de Evolution X para Android 15. Ya no se actualiza."
  - name: LineageOS
    archived: true
    android: 16
    version: "23.2"
    status: discontinued
    date: 2026-10-06
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261006-nightly-hawao-signed/lineage-23.2-20261006-nightly-hawao-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-23.2-20261006-nightly-hawao-signed
    sha256: "e73efbca86394468660e5a9d122fbe8e8fb839898d05fd821eb89640fc2bfbe5"
    filesize: "1.03 GB"
    security_patch: September 2026
    gapps: false
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g42-hawao.4808043/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261006-nightly-hawao-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261006-nightly-hawao-signed/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261006-nightly-hawao-signed/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261006-nightly-hawao-signed/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261006-nightly-hawao-signed/vendor_boot.img
    notes: "Last official LineageOS 23.2 nightly build (signed): September 2026 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 23.2 (firmada): parche de seguridad de septiembre de 2026, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
  - name: LineageOS
    archived: true
    android: 15
    version: "22.2"
    status: discontinued
    date: 2025-10-07
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251007-nightly-hawao-signed/lineage-22.2-20251007-nightly-hawao-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-22.2-20251007-nightly-hawao-signed
    sha256: "227f7de38cf0885e9905e6d5e09c6962f3a10735eb1bce5cb6c6ae248d40ae28"
    filesize: "0.94 GB"
    security_patch: September 2025
    gapps: false
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g42-hawao.4808043/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251007-nightly-hawao-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251007-nightly-hawao-signed/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251007-nightly-hawao-signed/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251007-nightly-hawao-signed/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251007-nightly-hawao-signed/vendor_boot.img
    notes: "Last official LineageOS 22.2 nightly build (signed): September 2025 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 22.2 (firmada): parche de seguridad de septiembre de 2025, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
  - name: LineageOS
    archived: true
    android: 14
    version: "21.0"
    status: discontinued
    date: 2024-12-24
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241224-nightly-hawao-signed/lineage-21.0-20241224-nightly-hawao-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-21.0-20241224-nightly-hawao-signed
    sha256: "338d102636d44669da72990828a9879e0cc35229db2b6a300d1ec7427f5a0186"
    filesize: "0.89 GB"
    security_patch: December 2024
    gapps: false
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g42-hawao.4808043/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241224-nightly-hawao-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241224-nightly-hawao-signed/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241224-nightly-hawao-signed/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241224-nightly-hawao-signed/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241224-nightly-hawao-signed/vendor_boot.img
    notes: "Last official LineageOS 21.0 nightly build (signed): December 2024 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 21.0 (firmada): parche de seguridad de diciembre de 2024, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
  - name: LineageOS
    archived: true
    android: 13
    version: "20.0"
    status: discontinued
    date: 2024-02-13
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-20.0-20240213-nightly-hawao-signed/lineage-20.0-20240213-nightly-hawao-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-20.0-20240213-nightly-hawao-signed
    sha256: "30f40e617c206e9484c40c4c24b03ea656d8a4dfce978ff9c1dbd8a14b2db080"
    filesize: "0.76 GB"
    security_patch: January 2024
    gapps: false
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g42-hawao.4808043/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-20.0-20240213-nightly-hawao-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-20.0-20240213-nightly-hawao-signed/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-20.0-20240213-nightly-hawao-signed/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-20.0-20240213-nightly-hawao-signed/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-20.0-20240213-nightly-hawao-signed/vendor_boot.img
    notes: "Last official LineageOS 20.0 nightly build (signed): January 2024 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 20.0 (firmada): parche de seguridad de enero de 2024, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
  - name: Infinity X
    type: unofficial
    archived: true
    android: 15
    version: "2.7"
    status: discontinued
    date: 2025-04-27
    download: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-hawao-20250427-1012-GAPPS-UNOFFICIAL/Project_Infinity-X-2.7-hawao-20250427-1012-GAPPS-UNOFFICIAL.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/Project_Infinity-X-2.7-hawao-20250427-1012-GAPPS-UNOFFICIAL
    filesize: "1.92 GB"
    security_patch: April 2025
    gapps: true
    forum: https://xdaforums.com/t/rom-15-unofficial-project-infinity-x-v2-7-for-moto-g42-hawao-20250527.4733471/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-hawao-20250427-1012-GAPPS-UNOFFICIAL/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-hawao-20250427-1012-GAPPS-UNOFFICIAL/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-hawao-20250427-1012-GAPPS-UNOFFICIAL/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-hawao-20250427-1012-GAPPS-UNOFFICIAL/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-hawao-20250427-1012-GAPPS-UNOFFICIAL/vendor_boot.img
    notes: "Unofficial build: SELinux enforcing, Linux kernel 4.19.325, signed with release keys. No longer updated."
    notes_es: "Build no oficial: SELinux enforcing, kernel Linux 4.19.325, firmada con release keys. Ya no se actualiza."
---
