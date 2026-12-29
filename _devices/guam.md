---
codename: guam
name: "Moto E7 Plus"
aka: ["Lenovo K12"]
vendor: Motorola
common: sm6225
platform: sm4250
soc: "Snapdragon 460"
android: 17
order: 1
maintained: true

roms:
  - name: Evolution X
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-e7-plus-guam.4807801/
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    type: test
    android: 17
    version: "24.0"
    status: active
    date: 2026-12-26
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-guam/lineage-24.0-20261226-UNOFFICIAL-guam.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-24.0-20261226-UNOFFICIAL-guam
    sha256: "e8c75422b3762ea43d3c759f9f892c49c7c7664f6a356964b57fe345de09a98b"
    filesize: "1.46 GB"
    security_patch: December 2026
    gapps: true
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-e7-plus-guam.4807801/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-guam/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-guam/dtbo.img
      - name: recovery.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-guam/recovery.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-guam/vbmeta.img
    notes: "Test build: December 2026 security patch, SELinux enforcing, GApps (MindTheGapps) included, Linux kernel 4.19.325-cip137 and ext4 filesystem. Also reworked SurfaceFlinger props, odm partition, dalvik heap and LMKD settings per RAM variant, blurs available (off by default) and Moto Camera 2 built from prebuilt source."
    notes_es: "Build de prueba: parche de seguridad de diciembre de 2026, SELinux enforcing, GApps (MindTheGapps) incluidas, kernel Linux 4.19.325-cip137 y sistema de archivos ext4. Además: props de SurfaceFlinger reorganizadas, partición odm, ajustes de dalvik heap y LMKD según la variante de RAM, blurs disponibles (desactivados por defecto) y Moto Camera 2 compilada desde prebuilts."
  - name: Evolution X
    android: 15
    version: "10.9"
    status: discontinued
    date: 2025-09-14
    download: https://cdn.evolution-x.org/guam/15/EvolutionX-15.0-20250914-guam-10.9-Official.zip
    sha256: "c7d1dac546fcad15e8bf72faa64d67fd4c23585495f15e0d51b17954985c976a"
    filesize: "2.13 GB"
    forum: https://xdaforums.com/t/rom-15-official-evolution-x-v10-6-for-moto-e7-plus-guam-20250601.4741427/
    files:
      - name: boot.img
        url: https://cdn.evolution-x.org/guam/15/boot/boot.img
      - name: dtbo.img
        url: https://cdn.evolution-x.org/guam/15/dtbo/dtbo.img
      - name: recovery.img
        url: https://cdn.evolution-x.org/guam/15/recovery/recovery.img
      - name: vbmeta.img
        url: https://cdn.evolution-x.org/guam/15/vbmeta/vbmeta.img
    notes: "Last official Evolution X build for Android 15. No longer updated."
    notes_es: "Última build oficial de Evolution X para Android 15. Ya no se actualiza."
  - name: LineageOS
    archived: true
    android: 15
    version: "22.2"
    status: discontinued
    date: 2025-10-09
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251009-nightly-guam-signed/lineage-22.2-20251009-nightly-guam-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-22.2-20251009-nightly-guam-signed
    sha256: "0776e04f4901e9fbeed128eae8beafdf84e26b2e8605c374841b9a50e444bd6b"
    filesize: "0.93 GB"
    security_patch: October 2025
    gapps: false
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-e7-plus-guam.4807801/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251009-nightly-guam-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251009-nightly-guam-signed/dtbo.img
      - name: recovery.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251009-nightly-guam-signed/recovery.img
      - name: super_empty.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251009-nightly-guam-signed/super_empty.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251009-nightly-guam-signed/vbmeta.img
    notes: "Last official LineageOS 22.2 nightly build (signed): October 2025 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 22.2 (firmada): parche de seguridad de octubre de 2025, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
  - name: LineageOS
    archived: true
    android: 14
    version: "21.0"
    status: discontinued
    date: 2024-12-26
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241226-nightly-guam-signed/lineage-21.0-20241226-nightly-guam-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-21.0-20241226-nightly-guam-signed
    sha256: "4cc68ca329cb76bee3eced5310bd7f1a54a9acf99aa303959057c1670d0bbd4c"
    filesize: "0.88 GB"
    security_patch: December 2024
    gapps: false
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-e7-plus-guam.4807801/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241226-nightly-guam-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241226-nightly-guam-signed/dtbo.img
      - name: recovery.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241226-nightly-guam-signed/recovery.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241226-nightly-guam-signed/vbmeta.img
    notes: "Last official LineageOS 21.0 nightly build (signed): December 2024 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 21.0 (firmada): parche de seguridad de diciembre de 2024, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
  - name: Infinity X
    type: unofficial
    archived: true
    android: 15
    version: "2.7"
    status: discontinued
    date: 2025-04-27
    download: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-guam-20250427-1926-GAPPS-UNOFFICIAL/Project_Infinity-X-2.7-guam-20250427-1926-GAPPS-UNOFFICIAL.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/Project_Infinity-X-2.7-guam-20250427-1926-GAPPS-UNOFFICIAL
    filesize: "1.95 GB"
    security_patch: April 2025
    gapps: true
    forum: https://xdaforums.com/t/rom-15-unofficial-project-infinity-x-v2-7-for-moto-e7-plus-guam-20250427.4733658/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-guam-20250427-1926-GAPPS-UNOFFICIAL/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-guam-20250427-1926-GAPPS-UNOFFICIAL/dtbo.img
      - name: recovery.img
        url: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-guam-20250427-1926-GAPPS-UNOFFICIAL/recovery.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-guam-20250427-1926-GAPPS-UNOFFICIAL/vbmeta.img
    notes: "Unofficial build: SELinux enforcing, Linux kernel 4.19.325, signed with release keys. No longer updated."
    notes_es: "Build no oficial: SELinux enforcing, kernel Linux 4.19.325, firmada con release keys. Ya no se actualiza."
  - name: LineageOS
    type: unofficial
    archived: true
    android: 14
    version: "21.0"
    status: discontinued
    date: 2025-02-20
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250220-UNOFFICIAL-guam/lineage-21.0-20250220-UNOFFICIAL-guam.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-21.0-20250220-UNOFFICIAL-guam
    filesize: "1.05 GB"
    security_patch: February 2025
    gapps: false
    forum: https://xdaforums.com/t/rom-unofficial-lineageos-21-0-for-moto-e7-plus-guam-20250220.4719849/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250220-UNOFFICIAL-guam/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250220-UNOFFICIAL-guam/dtbo.img
      - name: recovery.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250220-UNOFFICIAL-guam/recovery.img
      - name: super_empty.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250220-UNOFFICIAL-guam/super_empty.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250220-UNOFFICIAL-guam/vbmeta.img
    notes: "Unofficial build: SELinux enforcing, Linux kernel 4.19.325, signed with dev-keys. No longer updated."
    notes_es: "Build no oficial: SELinux enforcing, kernel Linux 4.19.325, firmada con dev-keys. Ya no se actualiza."
  - name: Evolution X
    type: unofficial
    archived: true
    android: 14
    version: "9.6"
    status: discontinued
    date: 2024-11-24
    download: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241124-guam-v9.6-Unofficial/EvolutionX-14.0-20241124-guam-v9.6-Unofficial.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/EvolutionX-14.0-20241124-guam-v9.6-Unofficial
    filesize: "1.80 GB"
    security_patch: November 2024
    gapps: true
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241124-guam-v9.6-Unofficial/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241124-guam-v9.6-Unofficial/dtbo.img
      - name: recovery.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241124-guam-v9.6-Unofficial/recovery.img
      - name: super_empty.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241124-guam-v9.6-Unofficial/super_empty.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241124-guam-v9.6-Unofficial/vbmeta.img
    notes: "Unofficial build: SELinux enforcing. No longer updated."
    notes_es: "Build no oficial: SELinux enforcing. Ya no se actualiza."
  - name: Evolution X
    type: unofficial
    archived: true
    android: 14
    version: "9.5"
    status: discontinued
    date: 2024-10-13
    download: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241013-guam-v9.5-Unofficial/EvolutionX-14.0-20241013-guam-v9.5-Unofficial.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/EvolutionX-14.0-20241013-guam-v9.5-Unofficial
    filesize: "1.81 GB"
    security_patch: October 2024
    gapps: true
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241013-guam-v9.5-Unofficial/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241013-guam-v9.5-Unofficial/dtbo.img
      - name: recovery.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241013-guam-v9.5-Unofficial/recovery.img
      - name: super_empty.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241013-guam-v9.5-Unofficial/super_empty.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241013-guam-v9.5-Unofficial/vbmeta.img
    notes: "Unofficial build: SELinux enforcing. No longer updated."
    notes_es: "Build no oficial: SELinux enforcing. Ya no se actualiza."
---
