#!/usr/bin/env node
// Cuaderno reproducible de reconstrucción de la fórmula de 2018.
//
// Objetivo: comparar las dos lecturas coherentes del papel
//   C) constructor/verificador: se elige el siguiente término L y la fórmula lo verifica.
//   P) predictor: con los términos conocidos, la fórmula da la continuación polinómica.
//
// No usa dependencias externas. Ejecutar con:
//   node experiments/reconstruccion.mjs
//
// La aritmética es exacta (fracciones con BigInt). El símbolo π se representa como una
// parte racional más un coeficiente racional de π, suficiente para este problema porque
// π solo aparece de forma lineal.

// ---------------------------------------------------------------------------
// Fracciones exactas
// ---------------------------------------------------------------------------

function gcd(a, b) {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b !== 0n) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a === 0n ? 1n : a;
}

class Fraction {
  constructor(numerator, denominator = 1n) {
    if (denominator === 0n) throw new Error("Denominador cero");
    if (denominator < 0n) {
      numerator = -numerator;
      denominator = -denominator;
    }
    const divisor = gcd(numerator, denominator);
    this.num = numerator / divisor;
    this.den = denominator / divisor;
  }

  static from(value) {
    if (value instanceof Fraction) return value;
    if (typeof value === "bigint") return new Fraction(value);
    if (typeof value === "number" && Number.isInteger(value)) {
      return new Fraction(BigInt(value));
    }
    throw new Error(`No se puede convertir a fracción: ${value}`);
  }

  add(other) {
    other = Fraction.from(other);
    return new Fraction(
      this.num * other.den + other.num * this.den,
      this.den * other.den,
    );
  }

  sub(other) {
    other = Fraction.from(other);
    return new Fraction(
      this.num * other.den - other.num * this.den,
      this.den * other.den,
    );
  }

  mul(other) {
    other = Fraction.from(other);
    return new Fraction(this.num * other.num, this.den * other.den);
  }

  div(other) {
    other = Fraction.from(other);
    if (other.num === 0n) throw new Error("División por cero");
    return new Fraction(this.num * other.den, this.den * other.num);
  }

  neg() {
    return new Fraction(-this.num, this.den);
  }

  isZero() {
    return this.num === 0n;
  }

  equals(other) {
    other = Fraction.from(other);
    return this.num === other.num && this.den === other.den;
  }

  toNumber() {
    return Number(this.num) / Number(this.den);
  }

  toString() {
    return this.den === 1n ? `${this.num}` : `${this.num}/${this.den}`;
  }
}

const F = (n, d = 1n) => new Fraction(BigInt(n), BigInt(d));

function factorial(n) {
  if (!Number.isInteger(n) || n < 0) throw new Error(`Factorial inválido: ${n}`);
  let result = 1n;
  for (let i = 2n; i <= BigInt(n); i++) result *= i;
  return result;
}

function binomial(n, k) {
  if (!Number.isInteger(n) || !Number.isInteger(k) || k < 0 || k > n) return 0n;
  let result = 1n;
  for (let i = 1n; i <= BigInt(k); i++) {
    result = (result * (BigInt(n) - BigInt(k) + i)) / i;
  }
  return result;
}

function sign(k) {
  return k % 2 === 0 ? 1n : -1n;
}

// ---------------------------------------------------------------------------
// Valores: a + b·π
// ---------------------------------------------------------------------------

class Value {
  constructor(real = F(0), pi = F(0)) {
    this.real = real;
    this.pi = pi;
  }

  static zero() {
    return new Value(F(0), F(0));
  }

  static rational(n, d = 1n) {
    return new Value(F(n, d), F(0));
  }

  static pi() {
    return new Value(F(0), F(1));
  }

  add(other) {
    return new Value(this.real.add(other.real), this.pi.add(other.pi));
  }

  sub(other) {
    return new Value(this.real.sub(other.real), this.pi.sub(other.pi));
  }

  mulF(fraction) {
    const f = Fraction.from(fraction);
    return new Value(this.real.mul(f), this.pi.mul(f));
  }

  divF(fraction) {
    const f = Fraction.from(fraction);
    return new Value(this.real.div(f), this.pi.div(f));
  }

  neg() {
    return new Value(this.real.neg(), this.pi.neg());
  }

  isZero() {
    return this.real.isZero() && this.pi.isZero();
  }

  equals(other) {
    return this.real.equals(other.real) && this.pi.equals(other.pi);
  }

  toNumber() {
    return this.real.toNumber() + this.pi.toNumber() * Math.PI;
  }

  toString() {
    const re = this.real;
    const pi = this.pi;

    const term = (fraction, symbol) => {
      if (fraction.equals(F(1))) return symbol;
      if (fraction.equals(F(-1))) return `-${symbol}`;
      if (fraction.den === 1n) return `${fraction.num}${symbol}`;
      return `(${fraction})${symbol}`;
    };

    if (pi.isZero()) return re.toString();
    if (re.isZero()) return term(pi, "π");
    if (pi.num > 0n) return `${re} + ${term(pi, "π")}`;
    return `${re} - ${term(pi.neg(), "π")}`;
  }
}

const V = (n) => Value.rational(n);

// ---------------------------------------------------------------------------
// Fórmulas del papel
// ---------------------------------------------------------------------------

function beta(n, alpha) {
  // alpha es 0-based: alpha[0] = a_1, alpha[1] = a_2, ...
  if (!Number.isInteger(n) || n < 1) {
    throw new Error("β_n no está definida para n < 1 (aparece (n-1)!).");
  }
  let sum = Value.zero();
  for (let k = 0; k <= n - 1; k++) {
    const coefficient = F(sign(k) * binomial(n - 1, k));
    sum = sum.add(alpha[k].mulF(coefficient));
  }
  return sum.divF(F(factorial(n - 1)));
}

function productSigned(n, m) {
  // ∏_{i=1}^{n-1} (i - m)
  let result = F(1);
  for (let i = 1; i <= n - 1; i++) {
    result = result.mul(F(i - m));
  }
  return result;
}

function productPositive(n, m) {
  // ∏_{i=1}^{n-1} (m - i)
  let result = F(1);
  for (let i = 1; i <= n - 1; i++) {
    result = result.mul(F(m - i));
  }
  return result;
}

function S_faithful(alpha, m) {
  // Si alpha incluye el término elegido (lectura C), su longitud es m y la suma
  // llega hasta m. Si solo tiene los términos conocidos (lectura P), su longitud
  // es m-1 y la suma llega hasta m-1.
  const limit = Math.min(m, alpha.length);
  let sum = Value.zero();
  for (let n = 1; n <= limit; n++) {
    sum = sum.add(beta(n, alpha).mulF(productSigned(n, m)));
  }
  return sum;
}

function verifyChosen(alphaWithChosen) {
  return S_faithful(alphaWithChosen, alphaWithChosen.length);
}

function predictNatural(alphaKnown) {
  return S_faithful(alphaKnown, alphaKnown.length + 1);
}

function S_literalConstant(alpha, m) {
  // Lectura literal del producto: ∏_{n=1}^{m-1}(m-n) = (m-1)!.
  // La suma original empieza en n=0, donde β_0 no está definida.
  // Para poder mostrar el efecto, se adopta la convención β_0 = α_0.
  let sum = alpha[0];
  for (let n = 1; n <= m - 1; n++) {
    sum = sum.add(beta(n, alpha));
  }
  return sum.mulF(F(factorial(m - 1)));
}

function S_literalPositiveProduct(alpha, m) {
  let sum = Value.zero();
  for (let n = 1; n <= m; n++) {
    sum = sum.add(beta(n, alpha).mulF(productPositive(n, m)));
  }
  return sum;
}

// ---------------------------------------------------------------------------
// Construcción del video: diferencias y polinomio de Newton
// ---------------------------------------------------------------------------

function differences(alpha) {
  const rows = [alpha.slice()];
  while (rows[rows.length - 1].length > 1) {
    const previous = rows[rows.length - 1];
    const next = [];
    for (let i = 0; i < previous.length - 1; i++) {
      next.push(previous[i + 1].sub(previous[i]));
    }
    rows.push(next);
  }
  return rows;
}

function newtonCoefficients(alpha) {
  // c_j = Δ^j α_0 / j!, j = 0..k-1
  const rows = differences(alpha);
  return rows.map((row, j) => row[0].divF(F(factorial(j))));
}

function newtonValueAt(alpha, x) {
  // P(x) = Σ_{j=0}^{k-1} Δ^j α_0 · C(x-1, j), para x entero.
  const rows = differences(alpha);
  let sum = Value.zero();
  for (let j = 0; j < alpha.length; j++) {
    const coefficient = F(binomial(x - 1, j));
    sum = sum.add(rows[j][0].mulF(coefficient));
  }
  return sum;
}

function videoValueAt(alpha, x) {
  // P(x) = Σ c_j · ∏_{i=1}^{j}(x-i), con j = 0..k-1.
  const coefficients = newtonCoefficients(alpha);
  let sum = Value.zero();
  let product = F(1);
  for (let j = 0; j < coefficients.length; j++) {
    sum = sum.add(coefficients[j].mulF(product));
    product = product.mul(F(x - (j + 1)));
  }
  return sum;
}

// ---------------------------------------------------------------------------
// Reporte
// ---------------------------------------------------------------------------

let failures = 0;

function check(condition, label) {
  if (!condition) {
    failures++;
    console.error(`  FALLA: ${label}`);
  }
}

function assertEqual(actual, expected, label) {
  check(actual.equals(expected), `${label}: se esperaba ${expected}, se obtuvo ${actual}`);
}

function formatAlpha(alpha) {
  return `[${alpha.map(String).join(", ")}]`;
}

function printHeader(title) {
  console.log("");
  console.log("=".repeat(78));
  console.log(title);
  console.log("=".repeat(78));
}

function run() {
  printHeader("RECONSTRUCCIÓN DE LA FÓRMULA DE 2018");
  console.log("Lecturas C (verifica el término elegido) y P (continuación polinómica)");
  console.log("Aritmética exacta con fracciones; π se representa como a + b·π.");

  // -------------------------------------------------------------------------
  // 1. Ejemplo del video: 1, 7, 11, π
  // -------------------------------------------------------------------------
  printHeader("1. Ejemplo del video: 1, 7, 11 → elegimos π");

  const videoAlpha = [V(1), V(7), V(11), Value.pi()];
  const videoKnown = [V(1), V(7), V(11)];
  const mVideo = videoAlpha.length;

  const betas = [];
  for (let n = 1; n <= mVideo; n++) betas.push(beta(n, videoAlpha));

  const products = [];
  for (let n = 1; n <= mVideo; n++) products.push(productSigned(n, mVideo));

  console.log(`α = ${formatAlpha(videoAlpha)}, m = ${mVideo}`);
  console.log("");
  console.log("  n | β_n                | ∏(i−m) | β_n · ∏(i−m)");
  console.log("  --+--------------------+--------+----------------");
  for (let n = 1; n <= mVideo; n++) {
    const contribution = betas[n - 1].mulF(products[n - 1]);
    console.log(
      `  ${n} | ${String(betas[n - 1]).padEnd(18)} | ` +
        `${String(products[n - 1]).padEnd(6)} | ${contribution}`,
    );
  }

  const verified = verifyChosen(videoAlpha);
  console.log("");
  console.log(`S_${mVideo} (lectura C) = ${verified}`);
  assertEqual(verified, Value.pi(), "C con 1, 7, 11, π debe devolver π");

  const natural = predictNatural(videoKnown);
  console.log(`S_4 (lectura P, con 1, 7, 11) = ${natural}`);
  assertEqual(natural, V(13), "P con 1, 7, 11 debe devolver 13");
  assertEqual(newtonValueAt(videoKnown, 4), V(13), "Newton(1,7,11) en 4");

  // -------------------------------------------------------------------------
  // 2. Tabla de la lectura P
  // -------------------------------------------------------------------------
  printHeader("2. Lectura P: continuación polinómica natural");

  const cases = [
    { name: "1, 7, 11", alpha: [1, 7, 11], pattern: "13" },
    { name: "1, 2, 4, 8", alpha: [1, 2, 4, 8], pattern: "16 (parece duplicarse)" },
    { name: "1, 1, 2, 3, 5 (Fibonacci)", alpha: [1, 1, 2, 3, 5], pattern: "8" },
    { name: "2, 3, 5, 7, 11 (primos)", alpha: [2, 3, 5, 7, 11], pattern: "13" },
    { name: "1, 4, 9, 16 (cuadrados)", alpha: [1, 4, 9, 16], pattern: "25" },
    { name: "3, 3, 3, 3 (constante)", alpha: [3, 3, 3, 3], pattern: "3" },
    { name: "5, 8, 11, 14 (aritmética)", alpha: [5, 8, 11, 14], pattern: "17" },
    { name: "2, 6, 18, 54 (geométrica)", alpha: [2, 6, 18, 54], pattern: "162" },
    { name: "0, 1, 4, 9", alpha: [0, 1, 4, 9], pattern: "16" },
    { name: "1, 2, 6, 24 (factoriales)", alpha: [1, 2, 6, 24], pattern: "120" },
  ];

  console.log("");
  console.log("  Secuencia                       | Patrón                     | P       | ¿Coincide?");
  console.log("  --------------------------------+----------------------------+---------+-----------");
  for (const testCase of cases) {
    const alpha = testCase.alpha.map(V);
    const p = predictNatural(alpha);
    const newton = newtonValueAt(alpha, alpha.length + 1);
    assertEqual(p, newton, `P vs Newton en ${testCase.name}`);
    const pattern = testCase.pattern;
    const numericPattern = Number(pattern.split(" ")[0]);
    const matches = Number.isFinite(numericPattern) && p.equals(V(numericPattern));
    console.log(
      `  ${testCase.name.padEnd(31)} | ${pattern.padEnd(26)} | ` +
        `${String(p).padEnd(7)} | ${matches ? "sí" : "no"}`,
    );
  }

  // -------------------------------------------------------------------------
  // 3. Lectura C sobre las mismas sucesiones, con un L arbitrario
  // -------------------------------------------------------------------------
  printHeader("3. Lectura C: elegimos un L cualquiera y la fórmula lo verifica");

  for (const testCase of cases) {
    const alpha = testCase.alpha.map(V);
    const chosen = V(1000 + alpha.length); // un valor arbitrario y distinto
    const withChosen = [...alpha, chosen];
    const s = verifyChosen(withChosen);
    assertEqual(s, chosen, `C con L=${chosen} en ${testCase.name}`);
    console.log(
      `  ${testCase.name.padEnd(31)} | L = ${String(chosen).padEnd(5)} | ` +
        `S = ${s} | ${s.equals(chosen) ? "OK" : "FALLA"}`,
    );
  }

  // -------------------------------------------------------------------------
  // 4. Relación con la construcción del video
  // -------------------------------------------------------------------------
  printHeader("4. Relación con la construcción del video");

  const videoCoefficients = newtonCoefficients(videoAlpha);
  console.log("  c_j = Δ^j α_0 / j!  (coeficientes de Newton del video)");
  for (let j = 1; j <= videoAlpha.length; j++) {
    const c = videoCoefficients[j - 1];
    const betaValue = beta(j, videoAlpha);
    const expectedC = betaValue.mulF(F(sign(j - 1)));
    assertEqual(c, expectedC, `c_${j} = (-1)^(j-1) β_${j}`);
    console.log(
      `  j=${j}: c_${j} = ${c}   |   (-1)^(j-1) β_${j} = ${expectedC}`,
    );
  }

  const videoAtM = videoValueAt(videoAlpha, mVideo);
  assertEqual(videoAtM, Value.pi(), "La construcción del video en m=4 debe dar π");
  console.log(`  P_4(4) construido con c_j = ${videoAtM}`);
  assertEqual(videoAtM, verifyChosen(videoAlpha), "video y papel C coinciden");

  // -------------------------------------------------------------------------
  // 5. Lecturas literales: por qué no funcionan
  // -------------------------------------------------------------------------
  printHeader("5. Lecturas literales del papel (documentadas, no adoptadas)");

  try {
    beta(0, videoAlpha);
    check(false, "β_0 debería ser indefinida");
  } catch (error) {
    console.log(`  β_0: ${error.message}`);
  }

  const literalConstant = S_literalConstant(videoAlpha, mVideo);
  console.log(
    `  Producto constante ∏(m−n) = (m−1)! con β_0 = α_0: S = ${literalConstant}`,
  );
  check(!literalConstant.equals(Value.pi()), "La lectura literal constante no da π");

  const literalPositive = S_literalPositiveProduct(videoAlpha, mVideo);
  console.log(
    `  Producto positivo ∏(m−i) en vez de ∏(i−m): S = ${literalPositive}`,
  );
  check(!literalPositive.equals(Value.pi()), "La lectura con producto positivo no da π");

  console.log("");
  console.log("  Observación: la lectura literal con producto constante ignora el último");
  console.log("  término (π) y no puede devolverlo. La lectura con producto positivo");
  console.log("  invierte los signos. La lectura fiel necesita ∏(i−m) y empezar en n=1.");

  // -------------------------------------------------------------------------
  // 6. Pruebas aleatorias deterministas
  // -------------------------------------------------------------------------
  printHeader("6. Pruebas aleatorias deterministas");

  let seed = 20261202;
  function random() {
    seed = (1103515245 * seed + 12345) % 2147483648;
    return seed;
  }

  let randomChecks = 0;
  for (let test = 0; test < 40; test++) {
    const length = 3 + (random() % 5); // 3..7 términos conocidos
    const alpha = [];
    for (let i = 0; i < length; i++) {
      alpha.push(V((random() % 21) - 10));
    }
    const chosen = V((random() % 21) - 10);

    const withChosen = [...alpha, chosen];
    assertEqual(verifyChosen(withChosen), chosen, `C aleatorio #${test}`);
    assertEqual(
      predictNatural(alpha),
      newtonValueAt(alpha, length + 1),
      `P vs Newton aleatorio #${test}`,
    );
    assertEqual(
      videoValueAt(withChosen, withChosen.length),
      chosen,
      `video vs C aleatorio #${test}`,
    );

    // Relación c_j = (-1)^(j-1) β_j para todos los j.
    const coefficients = newtonCoefficients(withChosen);
    for (let j = 1; j <= withChosen.length; j++) {
      assertEqual(
        coefficients[j - 1],
        beta(j, withChosen).mulF(F(sign(j - 1))),
        `relación c/β aleatoria #${test}, j=${j}`,
      );
    }
    randomChecks++;
  }
  console.log(`  ${randomChecks} sucesiones aleatorias verificadas con C, P y c/β.`);

  // -------------------------------------------------------------------------
  // Resumen
  // -------------------------------------------------------------------------
  printHeader("RESUMEN");
  if (failures === 0) {
    console.log("  OK: todas las comprobaciones pasaron.");
    console.log("");
    console.log("  Conclusión:");
    console.log("  - C: la fórmula verifica el término elegido L (identidad S_m = L).");
    console.log("  - P: con los términos conocidos, da la continuación polinómica.");
    console.log("  - La construcción del video y el papel coinciden vía c_j = (-1)^(j-1) β_j.");
    console.log("  - Las lecturas literales (suma desde 0, producto constante o positivo)");
    console.log("    no reproducen el ejemplo; hay que fijar los índices y el signo.");
  } else {
    console.log(`  FALLARON ${failures} comprobaciones.`);
    process.exitCode = 1;
  }
}

run();
