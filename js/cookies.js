const YEAR = 60 * 60 * 24 * 365; // wamebshi rom gamosaxos

//minichebuli aqvs saxeli, ise rom yvela gverdze imushaos da usaprtxoeba
export function setCookie(name, value) {
  document.cookie = `${name}=${value}; path=/; max-age=${YEAR}; SameSite=Lax`;
}
//teqts chris sachiro rom ipovos martivad
export function getCookie(name) {
  const cookies = document.cookie.split('; '); //calkeul cookied "vchrit" splitit

  //foris cikli titoeulad ighebs tito elements romelic sheicavs cookies saxelze da valueze
  //tu saxeli daemtxva, value dagvubrundeba nullis nacvlad
  for (const cookie of cookies) {
    const [key, value] = cookie.split('=');
    if (key === name) return value;
  }
  return null;
}
