module.exports = function reformatted(s, k) {
  const value = s.toUpperCase().split("-");

  let result = value[0];
  let rest = value.slice(1).join("");
  const groupSize = rest.length / k;

  for (let i = 0; i < groupSize; i++) {
    result = `${result}-${rest.slice(0, k)}`;
    rest = rest.slice(k);
  }

  return result;
};
