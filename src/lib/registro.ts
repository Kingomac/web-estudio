// Registro declarativo compartido por la CLI de Bun y Astro.
export const components: Record<string, { title: string; file: string }> = {
  'protocolos.ndp': { title: 'Resolución de vecinos NDP', file: 'src/components/lectura/Ndp.astro' },
  'protocolos.cabecera-ipv6': { title: 'Cabecera IPv6 campo a campo', file: 'src/components/lectura/CabeceraIpv6.astro' },
  'protocolos.eui64': { title: 'Construcción de EUI-64 modificado', file: 'src/components/lectura/Eui64.astro' },
  'protocolos.ndp-laboratorio': { title: 'NDP y SLAAC en movimiento', file: 'src/components/lectura/NdpLab.astro' },
  'protocolos.presupuesto-trama': { title: 'Presupuesto de una trama IEEE 802.15.4', file: 'src/components/lectura/PresupuestoTrama.astro' },
  'protocolos.compresion-iphc': { title: 'Compresión IPHC y NHC UDP', file: 'src/components/lectura/CompresionIphc.astro' },
  'protocolos.saltos-compresion': { title: 'Compresión por salto: mesh-under y route-over', file: 'src/components/lectura/SaltosCompresion.astro' },
  'protocolos.lorawan-recorrido': { title: 'Recorrido de un mensaje LoRaWAN y sus claves', file: 'src/components/lectura/LorawanRecorrido.astro' },
  'protocolos.lpwan-cronogramas': { title: 'Cronogramas de clases LoRaWAN y de PSM/eDRX', file: 'src/components/lectura/LpwanCronogramas.astro' },
  'protocolos.lorawan-trama': { title: 'Campos de una trama LoRaWAN', file: 'src/components/lectura/LorawanTrama.astro' },
  'dispositivos.puente-wheatstone': { title: 'Puente de Wheatstone como dos divisores', file: 'src/components/lectura/PuenteWheatstone.astro' },
  'dispositivos.figuras-radio': { title: 'Figuras del tema 6: enlace, antenas y polarización', file: 'src/components/lectura/FigurasRadio.astro' },
  'dispositivos.diagrama-radiacion': { title: 'Diagrama de radiación, directividad y anchos de haz', file: 'src/components/lectura/DiagramaRadiacion.astro' },
  'redes.figuras-introduccion': { title: 'Figuras del tema 1 de redes: componentes y tipos de redes IoT', file: 'src/components/lectura/FigurasIntroduccion.astro' },
  'redes.figuras-bluetooth': { title: 'Figuras del tema 2 de redes: pila, canales, roles y Mesh de BLE', file: 'src/components/lectura/FigurasBluetooth.astro' },
  'redes.figuras-thread': { title: 'Figuras del tema 3 de redes: Thread, IEEE 802.15.4 y Matter', file: 'src/components/lectura/FigurasThread.astro' },
  'redes.figuras-lpwan': { title: 'Figuras del tema 5 de redes: NB-IoT, LoRaWAN, Sigfox y Wi-Fi HaLow', file: 'src/components/lectura/FigurasLpwan.astro' },
  'dispositivos.amplificadores': { title: 'Montajes con el operacional ideal', file: 'src/components/lectura/Amplificadores.astro' },
};
export const workshops: Record<string, string> = { 'protocolos.ndp': 'protocolos.ndp' };
