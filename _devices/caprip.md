---
codename: caprip
name: "Moto G30"
aka: ["Lenovo K13 Pro"]
vendor: Motorola
common: sm6225
platform: sm6115
soc: "Snapdragon 662"
android: 17
order: 14
maintained: true

roms:
  - name: Evolution X
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g30-caprip.4808041/
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    type: test
    android: 17
    version: "24.0"
    status: active
    date: 2026-12-26
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-caprip/lineage-24.0-20261226-UNOFFICIAL-caprip.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-24.0-20261226-UNOFFICIAL-caprip
    sha256: "fcb3f8773b098de16615af001e846486f80b6e54e3b7913b54f6254ad70fa5bf"
    filesize: "1.43 GB"
    security_patch: December 2026
    gapps: true
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g30-caprip.4808041/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-caprip/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-caprip/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-caprip/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-caprip/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-caprip/vendor_boot.img
    notes: "Test build: December 2026 security patch, SELinux enforcing, GApps (MindTheGapps) included, Linux kernel 4.19.325-cip137 and ext4 filesystem. Also reworked SurfaceFlinger props, odm partition, dalvik heap and LMKD settings per RAM variant, blurs available (off by default) and Moto Camera 4 built from prebuilt source."
    notes_es: "Build de prueba: parche de seguridad de diciembre de 2026, SELinux enforcing, GApps (MindTheGapps) incluidas, kernel Linux 4.19.325-cip137 y sistema de archivos ext4. Además: props de SurfaceFlinger reorganizadas, partición odm, ajustes de dalvik heap y LMKD según la variante de RAM, blurs disponibles (desactivados por defecto) y Moto Camera 4 compilada desde prebuilts."
  - name: Evolution X
    android: 15
    version: "10.9"
    status: discontinued
    date: 2025-09-14
    download: https://cdn.evolution-x.org/caprip/15/EvolutionX-15.0-20250914-caprip-10.9-Official.zip
    sha256: "3b1aadcaf0225f1cc67316ea00a0d0a271f9f6cbd5b4d38facf9f9e9ec9b6eaa"
    filesize: "2.10 GB"
    forum: https://xdaforums.com/t/rom-15-official-evolution-x-v10-6-for-moto-g30-caprip-20250602.4741437/
    files:
      - name: boot.img
        url: https://cdn.evolution-x.org/caprip/15/boot/boot.img
      - name: dtbo.img
        url: https://cdn.evolution-x.org/caprip/15/dtbo/dtbo.img
      - name: vbmeta.img
        url: https://cdn.evolution-x.org/caprip/15/vbmeta/vbmeta.img
      - name: vbmeta_system.img
        url: https://cdn.evolution-x.org/caprip/15/vbmeta_system/vbmeta_system.img
      - name: vendor_boot.img
        url: https://cdn.evolution-x.org/caprip/15/vendor_boot/vendor_boot.img
    notes: "Last official Evolution X build for Android 15. No longer updated."
    notes_es: "Última build oficial de Evolution X para Android 15. Ya no se actualiza."
  - name: LineageOS
    archived: true
    android: 16
    version: "23.2"
    status: discontinued
    date: 2026-10-07
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261007-nightly-caprip-signed/lineage-23.2-20261007-nightly-caprip-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-23.2-20261007-nightly-caprip-signed
    sha256: "99b5d5bbc4a6cd2cdf21ee18dbc4577c993f3d050b8747aa74927ab176ee7099"
    filesize: "1.03 GB"
    security_patch: September 2026
    gapps: false
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g30-caprip.4808041/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261007-nightly-caprip-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261007-nightly-caprip-signed/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261007-nightly-caprip-signed/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261007-nightly-caprip-signed/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261007-nightly-caprip-signed/vendor_boot.img
    notes: "Last official LineageOS 23.2 nightly build (signed): September 2026 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 23.2 (firmada): parche de seguridad de septiembre de 2026, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
  - name: LineageOS
    archived: true
    android: 15
    version: "22.2"
    status: discontinued
    date: 2025-10-08
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251008-nightly-caprip-signed/lineage-22.2-20251008-nightly-caprip-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-22.2-20251008-nightly-caprip-signed
    sha256: "1cda4ca879e62775f8def40fb14da4e6217f2f9e49fdb0f8baf7703cfe5d19ad"
    filesize: "0.96 GB"
    security_patch: September 2025
    gapps: false
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g30-caprip.4808041/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251008-nightly-caprip-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251008-nightly-caprip-signed/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251008-nightly-caprip-signed/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251008-nightly-caprip-signed/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251008-nightly-caprip-signed/vendor_boot.img
    notes: "Last official LineageOS 22.2 nightly build (signed): September 2025 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 22.2 (firmada): parche de seguridad de septiembre de 2025, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
  - name: LineageOS
    archived: true
    android: 14
    version: "21.0"
    status: discontinued
    date: 2024-12-25
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241225-nightly-caprip-signed/lineage-21.0-20241225-nightly-caprip-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-21.0-20241225-nightly-caprip-signed
    sha256: "41b93aa07d18c95d73064a21469b4a5b4fdbaa5b14cec657d3379d2001146927"
    filesize: "0.91 GB"
    security_patch: December 2024
    gapps: false
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g30-caprip.4808041/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241225-nightly-caprip-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241225-nightly-caprip-signed/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241225-nightly-caprip-signed/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241225-nightly-caprip-signed/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241225-nightly-caprip-signed/vendor_boot.img
    notes: "Last official LineageOS 21.0 nightly build (signed): December 2024 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 21.0 (firmada): parche de seguridad de diciembre de 2024, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
  - name: LineageOS
    archived: true
    android: 13
    version: "20.0"
    status: discontinued
    date: 2023-06-30
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-20.0-20230630-nightly-caprip-signed/lineage-20.0-20230630-nightly-caprip-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-20.0-20230630-nightly-caprip-signed
    sha256: "033fbc384f3005806241a9f6e83c3cbab57b63e4336cef653477fe956a049328"
    filesize: "0.78 GB"
    security_patch: June 2023
    gapps: false
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g30-caprip.4808041/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-20.0-20230630-nightly-caprip-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-20.0-20230630-nightly-caprip-signed/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-20.0-20230630-nightly-caprip-signed/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-20.0-20230630-nightly-caprip-signed/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-20.0-20230630-nightly-caprip-signed/vendor_boot.img
    notes: "Last official LineageOS 20.0 nightly build (signed): June 2023 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 20.0 (firmada): parche de seguridad de junio de 2023, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
  - name: Infinity X
    type: unofficial
    archived: true
    android: 15
    version: "2.7"
    status: discontinued
    date: 2025-04-27
    download: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-caprip-20250427-0940-GAPPS-UNOFFICIAL/Project_Infinity-X-2.7-caprip-20250427-0940-GAPPS-UNOFFICIAL.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/Project_Infinity-X-2.7-caprip-20250427-0940-GAPPS-UNOFFICIAL
    filesize: "1.92 GB"
    security_patch: April 2025
    gapps: true
    forum: https://xdaforums.com/t/rom-15-unofficial-project-infinity-x-v2-7-for-moto-g30-caprip-20250527.4733469/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-caprip-20250427-0940-GAPPS-UNOFFICIAL/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-caprip-20250427-0940-GAPPS-UNOFFICIAL/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-caprip-20250427-0940-GAPPS-UNOFFICIAL/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-caprip-20250427-0940-GAPPS-UNOFFICIAL/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/Project_Infinity-X-2.7-caprip-20250427-0940-GAPPS-UNOFFICIAL/vendor_boot.img
    notes: "Unofficial build: SELinux enforcing, Linux kernel 4.19.325, signed with release keys. No longer updated."
    notes_es: "Build no oficial: SELinux enforcing, kernel Linux 4.19.325, firmada con release keys. Ya no se actualiza."
  - name: LineageOS
    type: unofficial
    archived: true
    android: 14
    version: "21.0"
    status: discontinued
    date: 2025-02-20
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250220-UNOFFICIAL-caprip/lineage-21.0-20250220-UNOFFICIAL-caprip.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-21.0-20250220-UNOFFICIAL-caprip
    filesize: "1.05 GB"
    security_patch: February 2025
    gapps: false
    forum: https://xdaforums.com/t/rom-unofficial-lineageos-21-0-for-moto-g30-caprip-20250220.4719854/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250220-UNOFFICIAL-caprip/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250220-UNOFFICIAL-caprip/dtbo.img
      - name: super_empty.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250220-UNOFFICIAL-caprip/super_empty.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250220-UNOFFICIAL-caprip/vbmeta.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20250220-UNOFFICIAL-caprip/vendor_boot.img
    notes: "Unofficial build: SELinux enforcing, Linux kernel 4.19.325, signed with dev-keys. No longer updated."
    notes_es: "Build no oficial: SELinux enforcing, kernel Linux 4.19.325, firmada con dev-keys. Ya no se actualiza."
  - name: Evolution X
    type: unofficial
    archived: true
    android: 14
    version: "9.6"
    status: discontinued
    date: 2024-11-24
    download: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241124-caprip-v9.6-Unofficial/EvolutionX-14.0-20241124-caprip-v9.6-Unofficial.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/EvolutionX-14.0-20241124-caprip-v9.6-Unofficial
    filesize: "1.77 GB"
    security_patch: November 2024
    gapps: true
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241124-caprip-v9.6-Unofficial/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241124-caprip-v9.6-Unofficial/dtbo.img
      - name: super_empty.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241124-caprip-v9.6-Unofficial/super_empty.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241124-caprip-v9.6-Unofficial/vbmeta.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241124-caprip-v9.6-Unofficial/vendor_boot.img
    notes: "Unofficial build: SELinux enforcing. No longer updated."
    notes_es: "Build no oficial: SELinux enforcing. Ya no se actualiza."
  - name: Evolution X
    type: unofficial
    archived: true
    android: 14
    version: "9.5"
    status: discontinued
    date: 2024-10-13
    download: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241013-caprip-v9.5-Unofficial/EvolutionX-14.0-20241013-caprip-v9.5-Unofficial.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/EvolutionX-14.0-20241013-caprip-v9.5-Unofficial
    filesize: "1.78 GB"
    security_patch: October 2024
    gapps: true
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241013-caprip-v9.5-Unofficial/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241013-caprip-v9.5-Unofficial/dtbo.img
      - name: super_empty.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241013-caprip-v9.5-Unofficial/super_empty.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20241013-caprip-v9.5-Unofficial/vendor_boot.img
    notes: "Unofficial build: SELinux enforcing. No longer updated."
    notes_es: "Build no oficial: SELinux enforcing. Ya no se actualiza."
  - name: Evolution X
    type: unofficial
    archived: true
    android: 14
    version: "9.4"
    status: discontinued
    date: 2024-09-09
    download: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20240909-caprip-v9.4-Unofficial/EvolutionX-14.0-20240909-caprip-v9.4-Unofficial.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/EvolutionX-14.0-20240909-caprip-v9.4-Unofficial
    filesize: "1.78 GB"
    security_patch: September 2024
    gapps: true
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20240909-caprip-v9.4-Unofficial/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20240909-caprip-v9.4-Unofficial/dtbo.img
      - name: super_empty.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20240909-caprip-v9.4-Unofficial/super_empty.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20240909-caprip-v9.4-Unofficial/vbmeta.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20240909-caprip-v9.4-Unofficial/vendor_boot.img
    notes: "Unofficial build: SELinux enforcing. No longer updated."
    notes_es: "Build no oficial: SELinux enforcing. Ya no se actualiza."
  - name: Evolution X
    type: unofficial
    archived: true
    android: 14
    version: "9.3"
    status: discontinued
    date: 2024-08-12
    download: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20240812-caprip-v9.3-Unofficial/EvolutionX-14.0-20240812-caprip-v9.3-Unofficial.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/EvolutionX-14.0-20240812-caprip-v9.3-Unofficial
    filesize: "1.57 GB"
    security_patch: August 2024
    gapps: true
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20240812-caprip-v9.3-Unofficial/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20240812-caprip-v9.3-Unofficial/dtbo.img
      - name: super_empty.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20240812-caprip-v9.3-Unofficial/super_empty.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20240812-caprip-v9.3-Unofficial/vbmeta.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/EvolutionX-14.0-20240812-caprip-v9.3-Unofficial/vendor_boot.img
    notes: "Unofficial build: SELinux enforcing. No longer updated."
    notes_es: "Build no oficial: SELinux enforcing. Ya no se actualiza."
---
