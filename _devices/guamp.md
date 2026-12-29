---
codename: guamp
name: "Moto G9 Play"
aka: ["Moto G9", "Lenovo K12 Note"]
vendor: Motorola
common: sm6225
platform: sm6115
soc: "Snapdragon 662"
android: 17
order: 7
maintained: true

roms:
  - name: Evolution X
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g9-play-moto-g9-guamp.4733352/
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    type: test
    android: 17
    version: "24.0"
    status: active
    date: 2026-12-26
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-guamp/lineage-24.0-20261226-UNOFFICIAL-guamp.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-24.0-20261226-UNOFFICIAL-guamp
    sha256: "69c6d95894dcaafe5fb49b67e346e81d33d8ffb7a8a0ec5ab264a5f0c6fec2af"
    filesize: "1.46 GB"
    security_patch: December 2026
    gapps: true
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g9-play-moto-g9-guamp.4733352/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-guamp/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-guamp/dtbo.img
      - name: recovery.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-guamp/recovery.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-guamp/vbmeta.img
    notes: "Test build: December 2026 security patch, SELinux enforcing, GApps (MindTheGapps) included, Linux kernel 4.19.325-cip137 and ext4 filesystem. Also reworked SurfaceFlinger props, odm partition, dalvik heap and LMKD settings per RAM variant, blurs available (off by default) and Moto Camera 2 built from prebuilt source."
    notes_es: "Build de prueba: parche de seguridad de diciembre de 2026, SELinux enforcing, GApps (MindTheGapps) incluidas, kernel Linux 4.19.325-cip137 y sistema de archivos ext4. Además: props de SurfaceFlinger reorganizadas, partición odm, ajustes de dalvik heap y LMKD según la variante de RAM, blurs disponibles (desactivados por defecto) y Moto Camera 2 compilada desde prebuilts."
  - name: Evolution X
    android: 15
    version: "10.9"
    status: discontinued
    date: 2025-09-17
    download: https://cdn.evolution-x.org/guamp/15/EvolutionX-15.0-20250917-guamp-10.9-Official.zip
    sha256: "8269bf620dfca0e25c40519f9aa1b479d0493adb830e71a07e5c695b095c1b53"
    filesize: "2.13 GB"
    forum: https://xdaforums.com/t/rom-15-official-evolution-x-v10-6-for-moto-g9-g9-play-guamp-20250601.4741428/
    files:
      - name: boot.img
        url: https://cdn.evolution-x.org/guamp/15/boot/boot.img
      - name: dtbo.img
        url: https://cdn.evolution-x.org/guamp/15/dtbo/dtbo.img
      - name: recovery.img
        url: https://cdn.evolution-x.org/guamp/15/recovery/recovery.img
      - name: vbmeta.img
        url: https://cdn.evolution-x.org/guamp/15/vbmeta/vbmeta.img
    notes: "Last official Evolution X build for Android 15. No longer updated."
    notes_es: "Última build oficial de Evolution X para Android 15. Ya no se actualiza."
  - name: LineageOS
    archived: true
    android: 15
    version: "22.2"
    status: discontinued
    date: 2025-10-06
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251006-nightly-guamp-signed/lineage-22.2-20251006-nightly-guamp-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-22.2-20251006-nightly-guamp-signed
    sha256: "bb67945f9128e2e5d372745eabdcb9ea337922db4b42762b56d965846c79e58b"
    filesize: "0.93 GB"
    security_patch: September 2025
    gapps: false
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g9-play-moto-g9-guamp.4733352/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251006-nightly-guamp-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251006-nightly-guamp-signed/dtbo.img
      - name: recovery.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251006-nightly-guamp-signed/recovery.img
      - name: super_empty.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251006-nightly-guamp-signed/super_empty.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251006-nightly-guamp-signed/vbmeta.img
    notes: "Last official LineageOS 22.2 nightly build (signed): September 2025 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 22.2 (firmada): parche de seguridad de septiembre de 2025, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
  - name: LineageOS
    archived: true
    android: 14
    version: "21.0"
    status: discontinued
    date: 2024-12-30
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241230-nightly-guamp-signed/lineage-21.0-20241230-nightly-guamp-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-21.0-20241230-nightly-guamp-signed
    sha256: "475020fbf466cc7f286496adcc0b9639121560bf07d93f34bd0385d2c1843a31"
    filesize: "0.88 GB"
    security_patch: December 2024
    gapps: false
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g9-play-moto-g9-guamp.4733352/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241230-nightly-guamp-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241230-nightly-guamp-signed/dtbo.img
      - name: recovery.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241230-nightly-guamp-signed/recovery.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241230-nightly-guamp-signed/vbmeta.img
    notes: "Last official LineageOS 21.0 nightly build (signed): December 2024 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 21.0 (firmada): parche de seguridad de diciembre de 2024, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
  - name: Infinity X
    type: unofficial
    archived: true
    android: 15
    version: "2.7"
    status: discontinued
    date: 2025-04-25
    download: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-guamp-20250425-0738-GAPPS-UNOFFICIAL/Project_Infinity-X-2.7-guamp-20250425-0738-GAPPS-UNOFFICIAL.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/Project_Infinity-X-2.7-guamp-20250425-0738-GAPPS-UNOFFICIAL
    filesize: "1.95 GB"
    security_patch: April 2025
    gapps: true
    forum: https://xdaforums.com/t/rom-15-unofficial-project-infinity-x-v2-7-for-moto-g9-g9-play-guamp-20250425.4733353/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-guamp-20250425-0738-GAPPS-UNOFFICIAL/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-guamp-20250425-0738-GAPPS-UNOFFICIAL/dtbo.img
      - name: recovery.img
        url: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-guamp-20250425-0738-GAPPS-UNOFFICIAL/recovery.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-guamp-20250425-0738-GAPPS-UNOFFICIAL/vbmeta.img
    notes: "Unofficial build: SELinux enforcing, Linux kernel 4.19.325, signed with release keys. No longer updated."
    notes_es: "Build no oficial: SELinux enforcing, kernel Linux 4.19.325, firmada con release keys. Ya no se actualiza."
  - name: LineageOS
    type: unofficial
    archived: true
    android: 14
    version: "21.0"
    status: discontinued
    date: 2025-02-20
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250220-UNOFFICIAL-guamp/lineage-21.0-20250220-UNOFFICIAL-guamp.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-21.0-20250220-UNOFFICIAL-guamp
    filesize: "1.06 GB"
    security_patch: February 2025
    gapps: false
    forum: https://xdaforums.com/t/rom-unofficial-lineageos-21-0-for-moto-g9-g9-play-guamp-20250220.4719847/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250220-UNOFFICIAL-guamp/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250220-UNOFFICIAL-guamp/dtbo.img
      - name: recovery.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250220-UNOFFICIAL-guamp/recovery.img
      - name: super_empty.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250220-UNOFFICIAL-guamp/super_empty.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250220-UNOFFICIAL-guamp/vbmeta.img
    notes: "Unofficial build: SELinux enforcing, Linux kernel 4.19.325, signed with dev-keys. No longer updated."
    notes_es: "Build no oficial: SELinux enforcing, kernel Linux 4.19.325, firmada con dev-keys. Ya no se actualiza."
  - name: Evolution X
    type: unofficial
    archived: true
    android: 14
    version: "9.6"
    status: discontinued
    date: 2024-11-24
    download: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241124-guamp-v9.6-Unofficial/EvolutionX-14.0-20241124-guamp-v9.6-Unofficial.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/EvolutionX-14.0-20241124-guamp-v9.6-Unofficial
    filesize: "1.81 GB"
    security_patch: November 2024
    gapps: true
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241124-guamp-v9.6-Unofficial/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241124-guamp-v9.6-Unofficial/dtbo.img
      - name: recovery.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241124-guamp-v9.6-Unofficial/recovery.img
      - name: super_empty.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241124-guamp-v9.6-Unofficial/super_empty.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241124-guamp-v9.6-Unofficial/vbmeta.img
    notes: "Unofficial build: SELinux enforcing. No longer updated."
    notes_es: "Build no oficial: SELinux enforcing. Ya no se actualiza."
  - name: Evolution X
    type: unofficial
    archived: true
    android: 14
    version: "9.5"
    status: discontinued
    date: 2024-10-13
    download: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241013-guamp-v9.5-Unofficial/EvolutionX-14.0-20241013-guamp-v9.5-Unofficial.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/EvolutionX-14.0-20241013-guamp-v9.5-Unofficial
    filesize: "1.81 GB"
    security_patch: October 2024
    gapps: true
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241013-guamp-v9.5-Unofficial/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241013-guamp-v9.5-Unofficial/dtbo.img
      - name: recovery.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241013-guamp-v9.5-Unofficial/recovery.img
      - name: super_empty.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241013-guamp-v9.5-Unofficial/super_empty.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241013-guamp-v9.5-Unofficial/vbmeta.img
    notes: "Unofficial build: SELinux enforcing. No longer updated."
    notes_es: "Build no oficial: SELinux enforcing. Ya no se actualiza."
---
