---
codename: rhode
name: "Moto G52"
vendor: Motorola
common: sm6225
platform: sm6225
soc: "Snapdragon 680"
android: 17
order: 20
maintained: true

roms:
  - name: Evolution X
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g52-rhode.4808044/
    # version: ""
    # status: active      # active | discontinued
    # date: 2026-11-03
  - name: LineageOS
    type: test
    android: 17
    version: "24.0"
    status: active
    date: 2026-12-26
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-rhode/lineage-24.0-20261226-UNOFFICIAL-rhode.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-24.0-20261226-UNOFFICIAL-rhode
    sha256: "d6bf4dc2bffdc3767ec7a15b9f2868c036d71358b499c67074297158bd74d070"
    filesize: "1.40 GB"
    security_patch: December 2026
    gapps: true
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g52-rhode.4808044/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-rhode/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-rhode/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-rhode/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-rhode/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-24.0-20261226-UNOFFICIAL-rhode/vendor_boot.img
    notes: "Test build: December 2026 security patch, SELinux enforcing, GApps (MindTheGapps) included, Linux kernel 4.19.325-cip137, ext4 filesystem, double tap to wake support and a fix for the screen sometimes staying black and not turning off properly after locking. Also reworked SurfaceFlinger props, odm partition, dalvik heap and LMKD settings per RAM variant, blurs available (off by default) and Moto Camera 4 built from prebuilt source."
    notes_es: "Build de prueba: parche de seguridad de diciembre de 2026, SELinux enforcing, GApps (MindTheGapps) incluidas, kernel Linux 4.19.325-cip137, sistema de archivos ext4, soporte para doble toque para despertar y corrección de la pantalla que a veces quedaba en negro y no se apagaba bien al bloquear. Además: props de SurfaceFlinger reorganizadas, partición odm, ajustes de dalvik heap y LMKD según la variante de RAM, blurs disponibles (desactivados por defecto) y Moto Camera 4 compilada desde prebuilts."
  - name: Evolution X
    android: 15
    version: "10.9"
    status: discontinued
    date: 2025-09-17
    download: https://cdn.evolution-x.org/rhode/15/EvolutionX-15.0-20250917-rhode-10.9-Official.zip
    sha256: "f6d4f58a0587e6fa6b00ad6cb165f42029d77d641e05261d55fea42dea595031"
    filesize: "2.07 GB"
    forum: https://xdaforums.com/t/rom-15-official-evolution-x-v10-6-for-moto-g52-rhode-20250602.4741439/
    files:
      - name: boot.img
        url: https://cdn.evolution-x.org/rhode/15/boot/boot.img
      - name: dtbo.img
        url: https://cdn.evolution-x.org/rhode/15/dtbo/dtbo.img
      - name: vbmeta.img
        url: https://cdn.evolution-x.org/rhode/15/vbmeta/vbmeta.img
      - name: vbmeta_system.img
        url: https://cdn.evolution-x.org/rhode/15/vbmeta_system/vbmeta_system.img
      - name: vendor_boot.img
        url: https://cdn.evolution-x.org/rhode/15/vendor_boot/vendor_boot.img
    notes: "Last official Evolution X build for Android 15. No longer updated."
    notes_es: "Última build oficial de Evolution X para Android 15. Ya no se actualiza."
  - name: LineageOS
    archived: true
    android: 16
    version: "23.2"
    status: discontinued
    date: 2026-10-10
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261010-nightly-rhode-signed/lineage-23.2-20261010-nightly-rhode-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-23.2-20261010-nightly-rhode-signed
    sha256: "c7d76dca3603806a50e938276337d5b1bd7b1468c337e4e5ca6ff497996b521f"
    filesize: "1.02 GB"
    security_patch: October 2026
    gapps: false
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g52-rhode.4808044/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261010-nightly-rhode-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261010-nightly-rhode-signed/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261010-nightly-rhode-signed/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261010-nightly-rhode-signed/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-23.2-20261010-nightly-rhode-signed/vendor_boot.img
    notes: "Last official LineageOS 23.2 nightly build (signed): October 2026 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 23.2 (firmada): parche de seguridad de octubre de 2026, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
  - name: LineageOS
    archived: true
    android: 15
    version: "22.2"
    status: discontinued
    date: 2025-10-11
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251011-nightly-rhode-signed/lineage-22.2-20251011-nightly-rhode-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-22.2-20251011-nightly-rhode-signed
    sha256: "8b2361c5565e1a8a5852fa352bac6743b7b7550911d41c21abf2dadd4db4755f"
    filesize: "0.95 GB"
    security_patch: October 2025
    gapps: false
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g52-rhode.4808044/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251011-nightly-rhode-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251011-nightly-rhode-signed/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251011-nightly-rhode-signed/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251011-nightly-rhode-signed/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-22.2-20251011-nightly-rhode-signed/vendor_boot.img
    notes: "Last official LineageOS 22.2 nightly build (signed): October 2025 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 22.2 (firmada): parche de seguridad de octubre de 2025, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
  - name: LineageOS
    archived: true
    android: 14
    version: "21.0"
    status: discontinued
    date: 2024-12-28
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241228-nightly-rhode-signed/lineage-21.0-20241228-nightly-rhode-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-21.0-20241228-nightly-rhode-signed
    sha256: "1d7db0b7bb0c82e2a2b0891c87988e9ae5354c38ecb0e621b572e6021dce81db"
    filesize: "0.90 GB"
    security_patch: December 2024
    gapps: false
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g52-rhode.4808044/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241228-nightly-rhode-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241228-nightly-rhode-signed/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241228-nightly-rhode-signed/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241228-nightly-rhode-signed/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-21.0-20241228-nightly-rhode-signed/vendor_boot.img
    notes: "Last official LineageOS 21.0 nightly build (signed): December 2024 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 21.0 (firmada): parche de seguridad de diciembre de 2024, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
  - name: LineageOS
    archived: true
    android: 13
    version: "20.0"
    status: discontinued
    date: 2024-02-10
    download: https://github.com/Deivid21/RELEASES/releases/download/lineage-20.0-20240210-nightly-rhode-signed/lineage-20.0-20240210-nightly-rhode-signed.zip
    changelog: https://github.com/Deivid21/RELEASES/releases/tag/lineage-20.0-20240210-nightly-rhode-signed
    sha256: "ec7d527d0261f3824cb64b397c94723c439bb1d24a1cdf17d1af81cbca66ab78"
    filesize: "0.77 GB"
    security_patch: January 2024
    gapps: false
    forum: https://xdaforums.com/t/rom-17-official-lineageos-24-0-for-moto-g52-rhode.4808044/
    files:
      - name: boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-20.0-20240210-nightly-rhode-signed/boot.img
      - name: dtbo.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-20.0-20240210-nightly-rhode-signed/dtbo.img
      - name: vbmeta.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-20.0-20240210-nightly-rhode-signed/vbmeta.img
      - name: vbmeta_system.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-20.0-20240210-nightly-rhode-signed/vbmeta_system.img
      - name: vendor_boot.img
        url: https://github.com/Deivid21/RELEASES/releases/download/lineage-20.0-20240210-nightly-rhode-signed/vendor_boot.img
    notes: "Last official LineageOS 20.0 nightly build (signed): January 2024 security patch, SELinux enforcing. No longer updated. Unmodified official nightly, mirrored for archival."
    notes_es: "Última nightly oficial de LineageOS 20.0 (firmada): parche de seguridad de enero de 2024, SELinux enforcing. Ya no se actualiza. Nightly oficial sin modificar, respaldada como archivo."
---
