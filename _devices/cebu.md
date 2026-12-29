---
codename: cebu
name: "Moto G9 Power"
aka: ["Lenovo K12 Pro"]
vendor: Motorola
common: sm6225
platform: sm6115
soc: "Snapdragon 662"
android: 17
order: 8
maintained: true

roms:
  - name: Evolution X
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g9-power-cebu.4719845/
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    type: test
    android: 17
    version: "24.0"
    status: active
    date: 2026-12-26
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-cebu/lineage-24.0-20261226-UNOFFICIAL-cebu.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-24.0-20261226-UNOFFICIAL-cebu
    sha256: "8d3594158c3c04216f8ee4402e533b16eec182eabbe0214653eefadf58b3a0bc"
    filesize: "1.47 GB"
    security_patch: December 2026
    gapps: true
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g9-power-cebu.4719845/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-cebu/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-cebu/dtbo.img
      - name: recovery.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-cebu/recovery.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-cebu/vbmeta.img
    notes: "Test build: December 2026 security patch, SELinux enforcing, GApps (MindTheGapps) included, Linux kernel 4.19.325-cip137 and ext4 filesystem. Also reworked SurfaceFlinger props, odm partition, dalvik heap and LMKD settings per RAM variant, blurs available (off by default) and Moto Camera 4 built from prebuilt source."
    notes_es: "Build de prueba: parche de seguridad de diciembre de 2026, SELinux enforcing, GApps (MindTheGapps) incluidas, kernel Linux 4.19.325-cip137 y sistema de archivos ext4. Además: props de SurfaceFlinger reorganizadas, partición odm, ajustes de dalvik heap y LMKD según la variante de RAM, blurs disponibles (desactivados por defecto) y Moto Camera 4 compilada desde prebuilts."
  - name: Evolution X
    android: 15
    version: "10.9"
    status: discontinued
    date: 2025-09-14
    download: https://cdn.evolution-x.org/cebu/15/EvolutionX-15.0-20250914-cebu-10.9-Official.zip
    sha256: "4fa6739a8058a893671c14986de2087c6839a4fb31e814c57566f21f2ea1e0f3"
    filesize: "2.14 GB"
    forum: https://xdaforums.com/t/rom-15-official-evolution-x-v10-6-for-moto-g9-power-cebu-20250601.4741426/
    files:
      - name: boot.img
        url: https://cdn.evolution-x.org/cebu/15/boot/boot.img
      - name: dtbo.img
        url: https://cdn.evolution-x.org/cebu/15/dtbo/dtbo.img
      - name: recovery.img
        url: https://cdn.evolution-x.org/cebu/15/recovery/recovery.img
      - name: vbmeta.img
        url: https://cdn.evolution-x.org/cebu/15/vbmeta/vbmeta.img
    notes: "Last official Evolution X build for Android 15. No longer updated."
    notes_es: "Última build oficial de Evolution X para Android 15. Ya no se actualiza."
  - name: LineageOS
    archived: true
    android: 16
    version: "23.2"
    status: discontinued
    date: 2026-10-10
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261010-nightly-cebu-signed/lineage-23.2-20261010-nightly-cebu-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-23.2-20261010-nightly-cebu-signed
    sha256: "827ecca728ff45cfe5bfe7fa3f6c1d6e95e3f93f376ca523cc6473e72e8ed5e2"
    filesize: "1.03 GB"
    security_patch: October 2026
    gapps: false
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g9-power-cebu.4719845/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261010-nightly-cebu-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261010-nightly-cebu-signed/dtbo.img
      - name: recovery.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261010-nightly-cebu-signed/recovery.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261010-nightly-cebu-signed/vbmeta.img
    notes: "Last official LineageOS 23.2 nightly build (signed): October 2026 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 23.2 (firmada): parche de seguridad de octubre de 2026, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
  - name: LineageOS
    archived: true
    android: 15
    version: "22.2"
    status: discontinued
    date: 2025-10-11
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251011-nightly-cebu-signed/lineage-22.2-20251011-nightly-cebu-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-22.2-20251011-nightly-cebu-signed
    sha256: "1f56a45e5dee6edd98bf9d7d8fb2c9092656faff0a33c944def09b2d454a5126"
    filesize: "0.93 GB"
    security_patch: October 2025
    gapps: false
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g9-power-cebu.4719845/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251011-nightly-cebu-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251011-nightly-cebu-signed/dtbo.img
      - name: recovery.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251011-nightly-cebu-signed/recovery.img
      - name: super_empty.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251011-nightly-cebu-signed/super_empty.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251011-nightly-cebu-signed/vbmeta.img
    notes: "Last official LineageOS 22.2 nightly build (signed): October 2025 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 22.2 (firmada): parche de seguridad de octubre de 2025, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
  - name: LineageOS
    archived: true
    android: 14
    version: "21.0"
    status: discontinued
    date: 2024-12-28
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241228-nightly-cebu-signed/lineage-21.0-20241228-nightly-cebu-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-21.0-20241228-nightly-cebu-signed
    sha256: "090e148c3842bc7c3f63cf66d1d7aaddb7a43bb009ab164174a4c1ff40d62e0a"
    filesize: "0.88 GB"
    security_patch: December 2024
    gapps: false
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g9-power-cebu.4719845/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241228-nightly-cebu-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241228-nightly-cebu-signed/dtbo.img
      - name: recovery.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241228-nightly-cebu-signed/recovery.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241228-nightly-cebu-signed/vbmeta.img
    notes: "Last official LineageOS 21.0 nightly build (signed): December 2024 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 21.0 (firmada): parche de seguridad de diciembre de 2024, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
  - name: Infinity X
    type: unofficial
    archived: true
    android: 15
    version: "2.7"
    status: discontinued
    date: 2025-04-25
    download: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-cebu-20250425-1552-GAPPS-UNOFFICIAL/Project_Infinity-X-2.7-cebu-20250425-1552-GAPPS-UNOFFICIAL.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/Project_Infinity-X-2.7-cebu-20250425-1552-GAPPS-UNOFFICIAL
    filesize: "1.96 GB"
    security_patch: April 2025
    gapps: true
    forum: https://xdaforums.com/t/rom-15-unofficial-project-infinity-x-v2-7-for-moto-g9-power-cebu-20250425.4733346/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-cebu-20250425-1552-GAPPS-UNOFFICIAL/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-cebu-20250425-1552-GAPPS-UNOFFICIAL/dtbo.img
      - name: recovery.img
        url: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-cebu-20250425-1552-GAPPS-UNOFFICIAL/recovery.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-cebu-20250425-1552-GAPPS-UNOFFICIAL/vbmeta.img
    notes: "Unofficial build: SELinux enforcing, Linux kernel 4.19.325, signed with release keys. No longer updated."
    notes_es: "Build no oficial: SELinux enforcing, kernel Linux 4.19.325, firmada con release keys. Ya no se actualiza."
  - name: LineageOS
    type: unofficial
    archived: true
    android: 14
    version: "21.0"
    status: discontinued
    date: 2025-02-20
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250220-UNOFFICIAL-cebu/lineage-21.0-20250220-UNOFFICIAL-cebu.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-21.0-20250220-UNOFFICIAL-cebu
    filesize: "1.06 GB"
    security_patch: February 2025
    gapps: false
    forum: https://xdaforums.com/t/rom-unofficial-lineageos-21-0-for-moto-g9-power-cebu-20250220.4683486/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250220-UNOFFICIAL-cebu/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250220-UNOFFICIAL-cebu/dtbo.img
      - name: recovery.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250220-UNOFFICIAL-cebu/recovery.img
      - name: super_empty.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250220-UNOFFICIAL-cebu/super_empty.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250220-UNOFFICIAL-cebu/vbmeta.img
    notes: "Unofficial build: SELinux enforcing, Linux kernel 4.19.325, signed with dev-keys. No longer updated."
    notes_es: "Build no oficial: SELinux enforcing, kernel Linux 4.19.325, firmada con dev-keys. Ya no se actualiza."
  - name: Evolution X
    type: unofficial
    archived: true
    android: 14
    version: "9.6"
    status: discontinued
    date: 2024-11-23
    download: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241123-cebu-v9.6-Unofficial/EvolutionX-14.0-20241123-cebu-v9.6-Unofficial.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/EvolutionX-14.0-20241123-cebu-v9.6-Unofficial
    filesize: "1.79 GB"
    security_patch: November 2024
    gapps: true
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241123-cebu-v9.6-Unofficial/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241123-cebu-v9.6-Unofficial/dtbo.img
      - name: recovery.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241123-cebu-v9.6-Unofficial/recovery.img
      - name: super_empty.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241123-cebu-v9.6-Unofficial/super_empty.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241123-cebu-v9.6-Unofficial/vbmeta.img
    notes: "Unofficial build: SELinux enforcing. No longer updated."
    notes_es: "Build no oficial: SELinux enforcing. Ya no se actualiza."
  - name: Evolution X
    type: unofficial
    archived: true
    android: 14
    version: "9.5"
    status: discontinued
    date: 2024-10-13
    download: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241013-cebu-v9.5-Unofficial/EvolutionX-14.0-20241013-cebu-v9.5-Unofficial.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/EvolutionX-14.0-20241013-cebu-v9.5-Unofficial
    filesize: "1.79 GB"
    security_patch: October 2024
    gapps: true
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241013-cebu-v9.5-Unofficial/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241013-cebu-v9.5-Unofficial/dtbo.img
      - name: recovery.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241013-cebu-v9.5-Unofficial/recovery.img
      - name: super_empty.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241013-cebu-v9.5-Unofficial/super_empty.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241013-cebu-v9.5-Unofficial/vbmeta.img
    notes: "Unofficial build: SELinux enforcing. No longer updated."
    notes_es: "Build no oficial: SELinux enforcing. Ya no se actualiza."
  - name: Evolution X
    type: unofficial
    archived: true
    android: 14
    version: "9.4"
    status: discontinued
    date: 2024-09-09
    download: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20240909-cebu-v9.4-Unofficial/EvolutionX-14.0-20240909-cebu-v9.4-Unofficial.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/EvolutionX-14.0-20240909-cebu-v9.4-Unofficial
    filesize: "1.79 GB"
    security_patch: September 2024
    gapps: true
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20240909-cebu-v9.4-Unofficial/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20240909-cebu-v9.4-Unofficial/dtbo.img
      - name: recovery.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20240909-cebu-v9.4-Unofficial/recovery.img
      - name: super_empty.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20240909-cebu-v9.4-Unofficial/super_empty.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20240909-cebu-v9.4-Unofficial/vbmeta.img
    notes: "Unofficial build: SELinux enforcing. No longer updated."
    notes_es: "Build no oficial: SELinux enforcing. Ya no se actualiza."
  - name: Evolution X
    type: unofficial
    archived: true
    android: 14
    version: "9.3"
    status: discontinued
    date: 2024-08-13
    download: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20240813-cebu-v9.3-Unofficial/EvolutionX-14.0-20240813-cebu-v9.3-Unofficial.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/EvolutionX-14.0-20240813-cebu-v9.3-Unofficial
    filesize: "1.53 GB"
    security_patch: August 2024
    gapps: true
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20240813-cebu-v9.3-Unofficial/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20240813-cebu-v9.3-Unofficial/dtbo.img
      - name: recovery.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20240813-cebu-v9.3-Unofficial/recovery.img
      - name: super_empty.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20240813-cebu-v9.3-Unofficial/super_empty.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20240813-cebu-v9.3-Unofficial/vbmeta.img
    notes: "Unofficial build: SELinux enforcing. No longer updated."
    notes_es: "Build no oficial: SELinux enforcing. Ya no se actualiza."
---
