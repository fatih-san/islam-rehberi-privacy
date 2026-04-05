// .hdata dosyaları Metro tarafından asset olarak paketlenir
declare module '*.hdata' {
  const value: number;
  export default value;
}
