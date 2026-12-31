---
title: How to install a ROM
description: Clean install from stock firmware.
order: 2
devices: [all]
per_device: true
image: /assets/img/guides/install-rom.svg
updated: 2026-12-17
title_es: Cómo instalar una ROM
description_es: Instalación limpia desde firmware stock.
---

{% assign install_devices = "" | split: "" %}
{% for d in site.devices %}{% assign d_released = d.roms | where_exp: "r", "r.released != false" | where_exp: 'r', 'r.type != "unofficial"' %}{% if site.data.install[d.codename] and d_released.size > 0 and d.stage != "coming-soon" %}{% assign install_devices = install_devices | push: d %}{% endif %}{% endfor %}
{% assign install_devices = install_devices | sort: "name" %}

<div data-lang="en" markdown="1">

> **Warning:** a clean install wipes all your data. Back up everything you want to keep first.

## Requirements

- Unlocked bootloader ([how to unlock it](../unlock-bootloader/))
- [Platform tools](https://developer.android.com/tools/releases/platform-tools) (adb and fastboot)
- Stock firmware on your phone: you can install it with Motorola's [Software Fix](https://en-us.support.motorola.com/app/softwarefix) tool (Windows only)

</div>

<div data-lang="es" markdown="1">

> **Advertencia:** una instalación limpia borra todos tus datos. Respalda primero todo lo que quieras conservar.

## Requisitos

- Bootloader desbloqueado ([cómo desbloquearlo](../unlock-bootloader/))
- [Platform tools](https://developer.android.com/tools/releases/platform-tools) (adb y fastboot)
- Firmware stock en el teléfono: puedes instalarlo con la herramienta [Software Fix](https://en-us.support.motorola.com/app/softwarefix) de Motorola (solo Windows)

</div>

<div class="install-pick">
  <h2><span data-lang="en">Your device</span><span data-lang="es">Tu dispositivo</span></h2>
  <select id="install-device" aria-label="Choose your device" data-i18n-label="install_pick">
    <option value="" data-i18n="install_pick">Choose your device…</option>
    {% for d in install_devices %}<option value="{{ d.codename }}">{{ d.name }} ({{ d.codename }})</option>
    {% endfor %}
  </select>
  <p class="muted" data-install-pick><span data-lang="en">The steps below change with your device: pick it to see its exact commands.</span><span data-lang="es">Los pasos cambian según tu dispositivo: elígelo para ver sus comandos exactos.</span></p>
</div>

<div data-install-steps hidden>
<div data-lang="en">
  <h2>Steps</h2>
  <ol>
    <li>From your device page, download the ROM zip and these images: <strong data-install-files></strong>.</li>
    <li>Reboot to fastboot:
      <pre class="code"><code>adb reboot bootloader</code></pre></li>
    <li>Flash the images and reboot to recovery:
      <pre class="code install-cmds"><code></code></pre></li>
    <li>In the recovery, go to <strong>Factory reset → Format data / factory reset</strong>.</li>
    <li>Go back, choose <strong>Apply update → Apply from ADB</strong> and send the ROM from your PC:
      <pre class="code"><code>adb -d sideload rom.zip</code></pre></li>
    <li><em>Optional:</em> to install GApps or another add-on, go to <strong>Advanced → Reboot to recovery</strong>, then choose <strong>Apply update → Apply from ADB</strong> again and send the zip:
      <pre class="code"><code>adb -d sideload addon.zip</code></pre>
      For GApps, the ones recommended by <a href="https://wiki.lineageos.org/gapps/">LineageOS</a> are the best choice. Skip this if your build already includes GApps (it says so on your device page).</li>
    <li>When it finishes, choose <strong>Reboot system now</strong>.</li>
  </ol>
</div>
<div data-lang="es">
  <h2>Pasos</h2>
  <ol>
    <li>Desde la página de tu dispositivo, descarga el zip de la ROM y estas imágenes: <strong data-install-files></strong>.</li>
    <li>Reinicia en fastboot:
      <pre class="code"><code>adb reboot bootloader</code></pre></li>
    <li>Flashea las imágenes y reinicia en recovery:
      <pre class="code install-cmds"><code></code></pre></li>
    <li>En el recovery, ve a <strong>Factory reset → Format data / factory reset</strong>.</li>
    <li>Vuelve, elige <strong>Apply update → Apply from ADB</strong> y envía la ROM desde tu PC:
      <pre class="code"><code>adb -d sideload rom.zip</code></pre></li>
    <li><em>Opcional:</em> para instalar GApps u otro complemento, ve a <strong>Advanced → Reboot to recovery</strong>, luego elige otra vez <strong>Apply update → Apply from ADB</strong> y envía el zip:
      <pre class="code"><code>adb -d sideload complemento.zip</code></pre>
      Para GApps, lo mejor son las que recomienda <a href="https://wiki.lineageos.org/gapps/">LineageOS</a>. Omite este paso si tu build ya incluye GApps (lo indica la página de tu dispositivo).</li>
    <li>Cuando termine, elige <strong>Reboot system now</strong>.</li>
  </ol>
</div>
</div>

<script id="install-data" type="application/json">{{ site.data.install | jsonify }}</script>
