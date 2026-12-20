export const bank = [
  [
    "limits",
    "What is lim(x → 4) (x² − 16)/(x − 4)?",
    [
      "0",
      "4",
      "8",
      "Undefined"
    ],
    2,
    "For x ≠ 4, the quotient is x + 4. Its limit is 8."
  ],
  [
    "limits",
    "For x < 2, f(x) = 3x − 1; for x ≥ 2, f(x) = x² + k. Which k makes f continuous at 2?",
    [
      "1",
      "4",
      "5",
      "−1"
    ],
    0,
    "The left-hand limit is 5. The right-hand value is 4 + k, so k = 1."
  ],
  [
    "derivatives",
    "At x = 1, what is the slope of the tangent to y = x²eˣ?",
    [
      "e",
      "2e",
      "3",
      "3e"
    ],
    3,
    "The product rule gives (2x + x²)eˣ. At x = 1 this is 3e."
  ],
  [
    "derivatives",
    "A square’s side length increases at 0.5 cm/s. How fast does its area increase when its side is 6 cm?",
    [
      "3 cm²/s",
      "6 cm²/s",
      "12 cm²/s",
      "18 cm²/s"
    ],
    1,
    "For A = s², dA/dt = 2s(ds/dt) = 2(6)(0.5) = 6 cm²/s."
  ],
  [
    "integrals",
    "Water enters a tank at 4 + 2t liters per minute, with t in minutes. How much enters from t = 0 to t = 3?",
    [
      "12 L",
      "15 L",
      "21 L",
      "30 L"
    ],
    2,
    "Integrate the rate: [4t + t²] from 0 to 3 equals 12 + 9 = 21 L."
  ],
  [
    "integrals",
    "Which function is an antiderivative of 6x/(1 + 3x²)?",
    [
      "ln(1 + 3x²)",
      "6 ln(1 + 3x²)",
      "1/(1 + 3x²)",
      "3x² ln(x)"
    ],
    0,
    "The derivative of ln(u) is u′/u. Here u = 1 + 3x² and u′ = 6x."
  ],
  [
    "series",
    "What is the sum of the infinite series 12 − 4 + 4/3 − 4/9 + ⋯?",
    [
      "6",
      "8",
      "16",
      "9"
    ],
    3,
    "The first term is 12 and the ratio is −1/3. Sum = 12/(1 + 1/3) = 9."
  ],
  [
    "series",
    "Which series, summed from n = 1 to ∞, converges absolutely?",
    [
      "∑ 1/n",
      "∑ (−1)ⁿ/n",
      "∑ (−1)ⁿ/n²",
      "∑ 1/√n"
    ],
    2,
    "All sums start at n = 1 and extend to infinity. Taking absolute values of (−1)ⁿ/n² gives a convergent p-series with p = 2."
  ],
  [
    "algebra",
    "Solve √(x + 6) = x for real x.",
    [
      "x = −2 only",
      "x = 3 only",
      "x = −2 or 3",
      "No real solution"
    ],
    1,
    "Squaring gives −2 and 3. The original square root is nonnegative, so only 3 works."
  ],
  [
    "algebra",
    "A line through (−2, 1) and (4, 10) has which y-intercept?",
    [
      "4",
      "−2",
      "3/2",
      "7"
    ],
    0,
    "The slope is 9/6 = 3/2. At (−2, 1), y = (3/2)x + b gives b = 4."
  ],
  [
    "functions",
    "A quantity triples every four hours. If its initial value is 50, which formula gives its value after t hours?",
    [
      "50(4)^(t/3)",
      "50(3)^(4t)",
      "50 + 3t/4",
      "50(3)^(t/4)"
    ],
    3,
    "The exponent counts four-hour periods. At t = 4 the value is 150."
  ],
  [
    "functions",
    "Let f(x) = 2x − 5 and g(x) = x² + 1. Find f(g(−2)).",
    [
      "−5",
      "−3",
      "5",
      "82"
    ],
    2,
    "First g(−2) = 5, then f(5) = 10 − 5 = 5."
  ],
  [
    "statistics",
    "A dataset has median 18 and interquartile range 7. If every value increases by 6, what are the new median and interquartile range?",
    [
      "24 and 13",
      "24 and 7",
      "18 and 13",
      "18 and 7"
    ],
    1,
    "Both quartiles shift up by 6 and their difference stays the same. The median becomes 24."
  ],
  [
    "statistics",
    "A randomized experiment compares two fertilizers. What is the main purpose of randomly assigning plants to treatments?",
    [
      "To balance other influences between groups on average",
      "To guarantee a representative sample of all plants",
      "To guarantee identical groups for every trait",
      "To remove all measurement error"
    ],
    0,
    "Random assignment helps balance confounders. Random sampling helps with population representativeness."
  ],
  [
    "probability",
    "A bag contains 3 blue and 2 green counters. Two are drawn without replacement. What is the probability both are green?",
    [
      "4/25",
      "2/5",
      "1/5",
      "1/10"
    ],
    3,
    "Multiply 2/5 by 1/4. The product is 1/10."
  ],
  [
    "algebra",
    "If log₃(x − 1) = 2, what is x?",
    [
      "7",
      "8",
      "10",
      "27"
    ],
    2,
    "Rewrite as x − 1 = 3² = 9. Then x = 10."
  ],
  [
    "probability",
    "If A and B are independent, P(A) = 0.4 and P(B) = 0.25, what is P(A or B), including the possibility both occur?",
    [
      "0.55",
      "0.65",
      "0.10",
      "0.45"
    ],
    0,
    "Independence gives P(A and B) = 0.10. Inclusion–exclusion gives 0.40 + 0.25 − 0.10 = 0.55."
  ],
  [
    "mechanics",
    "A 4 kg cart starts at rest. A constant net horizontal force of 6 N acts for 2 s. What is its final speed?",
    [
      "3 m/s",
      "1.5 m/s",
      "6 m/s",
      "12 m/s"
    ],
    0,
    "Acceleration is 6/4 = 1.5 m/s². After 2 s, the speed is 3 m/s."
  ],
  [
    "mechanics",
    "A 2 kg puck at 6 m/s sticks to a stationary 4 kg puck. With no external horizontal impulse, what is their final speed?",
    [
      "1 m/s",
      "2 m/s",
      "3 m/s",
      "6 m/s"
    ],
    1,
    "Conserve momentum: 12 kg·m/s = (6 kg)v. Thus v = 2 m/s."
  ],
  [
    "rotation",
    "A 12 N force acts at the end of a 0.50 m wrench at a 30° angle to the wrench. What is the torque magnitude about the other end?",
    [
      "12 N·m",
      "6 N·m",
      "3 N·m",
      "About 5.2 N·m"
    ],
    2,
    "Torque magnitude is rF sin θ = (0.50)(12)sin 30° = 3 N·m."
  ],
  [
    "rotation",
    "Two objects with different moments of inertia about fixed axles receive equal nonzero net torques. Which has the greater angular acceleration magnitude?",
    [
      "The one with greater moment of inertia",
      "They have equal angular accelerations",
      "The one already rotating faster",
      "The one with smaller moment of inertia"
    ],
    3,
    "Angular acceleration magnitude is net torque magnitude divided by moment of inertia."
  ],
  [
    "fluids",
    "Two small holes at different depths open to the atmosphere from a large tank of water. Neglect viscosity. Where is the initial outflow speed greater?",
    [
      "At the deeper hole",
      "At the shallower hole",
      "At both equally",
      "At neither"
    ],
    0,
    "The ideal speed is √(2gh), which increases with depth h below the surface."
  ],
  [
    "thermo",
    "A gas absorbs 160 J of heat while doing 90 J of work on its surroundings. How does its internal energy change?",
    [
      "Decreases by 70 J",
      "Increases by 70 J",
      "Increases by 250 J",
      "Decreases by 250 J"
    ],
    1,
    "Heat into the gas adds 160 J and work done by the gas subtracts 90 J. Net change is +70 J."
  ],
  [
    "waves",
    "A wave on a string has frequency 8 Hz and wavelength 0.25 m. What is its speed?",
    [
      "0.03125 m/s",
      "0.5 m/s",
      "2 m/s",
      "32 m/s"
    ],
    2,
    "Wave speed is frequency times wavelength: 8 × 0.25 = 2 m/s.",
    [
      "ap-physics-2",
      "natural-sciences"
    ]
  ],
  [
    "waves",
    "An open-open pipe of length L vibrates at its fundamental frequency, ignoring end correction. How long is the wavelength?",
    [
      "L/4",
      "L/2",
      "L",
      "2L"
    ],
    3,
    "The fundamental fits half a wavelength in the pipe.",
    [
      "ap-physics-2",
      "natural-sciences"
    ]
  ],
  [
    "optics",
    "An object is placed 30 cm from a thin converging lens with focal length 10 cm. At what distance from the lens does the real image form?",
    [
      "15 cm",
      "20 cm",
      "30 cm",
      "40 cm"
    ],
    0,
    "The lens equation gives 1/dᵢ = 1/10 − 1/30 = 1/15, so dᵢ = 15 cm."
  ],
  [
    "electricity",
    "A 3 Ω and a 6 Ω resistor are connected in parallel across a 12 V ideal source. What is the total current from the source?",
    [
      "2 A",
      "6 A",
      "4 A",
      "1.33 A"
    ],
    1,
    "The two branches draw 4 A and 2 A. The total is 6 A."
  ],
  [
    "electricity",
    "If the distance between two isolated point charges doubles, what happens to the magnitude of their electrostatic force?",
    [
      "It doubles",
      "It is cut in half",
      "It is cut to one quarter",
      "It stays the same"
    ],
    2,
    "For fixed charges, Coulomb force is proportional to 1/r²."
  ],
  [
    "magnetism",
    "A proton travels parallel to a uniform magnetic field. What is the magnitude of the magnetic force?",
    [
      "qvB/2",
      "qvB",
      "2qvB",
      "Zero"
    ],
    3,
    "Magnetic force is |q|vB sin θ. Here θ = 0°."
  ],
  [
    "magnetism",
    "A closed conducting loop is stationary in a uniform magnetic field perpendicular to its plane. Which change can induce an emf?",
    [
      "Increasing the field magnitude",
      "Keeping the field and loop unchanged",
      "Holding a constant nonzero flux",
      "Choosing the opposite sign convention for flux"
    ],
    0,
    "Increasing B changes the magnetic flux through the loop."
  ],
  [
    "modern",
    "Two photons have wavelengths 400 nm and 800 nm in vacuum. What is the ratio E₄₀₀/E₈₀₀?",
    [
      "1/2",
      "2",
      "1",
      "4"
    ],
    1,
    "Photon energy is hc/λ. Halving wavelength doubles energy."
  ],
  [
    "cell",
    "A protein destined for secretion enters which compartment while a bound ribosome synthesizes it?",
    [
      "Lysosome",
      "Nucleolus",
      "Rough endoplasmic reticulum",
      "Mitochondrial matrix"
    ],
    2,
    "Secreted proteins generally enter the rough ER during translation, then pass through the Golgi and vesicles."
  ],
  [
    "cell",
    "A membrane permeable to water but not sucrose separates solutions of 0.1 M and 0.4 M sucrose at equal initial pressure. Which way does water initially move on net?",
    [
      "From 0.4 M to 0.1 M",
      "No net movement",
      "Only sucrose crosses",
      "From 0.1 M to 0.4 M"
    ],
    3,
    "Under these conditions water moves toward the higher concentration of impermeant solute."
  ],
  [
    "metabolism",
    "What does an enzyme change in a reaction under fixed conditions?",
    [
      "The activation energy of the pathway",
      "The equilibrium constant",
      "The overall free-energy change",
      "The total mass of reactants and products"
    ],
    0,
    "A catalyst offers a lower-activation-energy pathway without changing the free-energy change or equilibrium."
  ],
  [
    "metabolism",
    "Which process directly produces the O₂ released during photosynthesis?",
    [
      "Reduction of CO₂ in the Calvin cycle",
      "Splitting water at photosystem II",
      "Oxidation of glucose in mitochondria",
      "ATP synthesis in the thylakoid membrane"
    ],
    1,
    "Photosystem II obtains electrons by oxidizing water, releasing oxygen."
  ],
  [
    "metabolism",
    "Where is oxygen used directly as a reactant in aerobic cellular respiration in eukaryotes?",
    [
      "Glycolysis",
      "Citric acid cycle",
      "Electron transport chain",
      "Substrate-level phosphorylation"
    ],
    2,
    "At the end of the electron transport chain, oxygen accepts electrons and is reduced to water."
  ],
  [
    "genetics",
    "A pea plant with genotype Aa is crossed with an aa plant. Assuming complete dominance and Mendelian segregation, what fraction show the recessive phenotype?",
    [
      "0",
      "1/4",
      "3/4",
      "1/2"
    ],
    3,
    "The Aa parent passes a half the time; the aa parent always passes a. Half are aa."
  ],
  [
    "genetics",
    "Which event normally separates homologous chromosomes rather than sister chromatids?",
    [
      "Anaphase I",
      "Anaphase II",
      "Metaphase II",
      "Prophase II"
    ],
    0,
    "Homologs separate in meiosis I. Sister chromatids typically separate in meiosis II."
  ],
  [
    "expression",
    "What RNA sequence is transcribed from the short DNA template segment 3′-TAC GGA-5′?",
    [
      "5′-TAC GGA-3′",
      "5′-AUG CCU-3′",
      "5′-ATG CCT-3′",
      "5′-UAC GGA-3′"
    ],
    1,
    "RNA is antiparallel and complementary to the template, with U in place of T."
  ],
  [
    "evolution",
    "After a random wildfire, a small surviving population has different allele frequencies even though the alleles did not affect survival. What explains the change?",
    [
      "Gene flow",
      "Directional selection",
      "Genetic drift",
      "Assortative mating"
    ],
    2,
    "Random sampling of survivors can change allele frequencies: a population bottleneck."
  ],
  [
    "evolution",
    "In Hardy–Weinberg equilibrium, the frequency of a recessive allele is 0.20. What fraction are heterozygous?",
    [
      "0.04",
      "0.20",
      "0.64",
      "0.32"
    ],
    3,
    "With q = 0.20 and p = 0.80, 2pq = 0.32."
  ],
  [
    "ecology",
    "In dN/dt = rN(1 − N/K), where r > 0, at what population size is absolute growth rate greatest?",
    [
      "K/2",
      "K",
      "K/4",
      "0"
    ],
    0,
    "The growth expression is a downward-opening quadratic with zeros at 0 and K. Its maximum is halfway between."
  ],
  [
    "ecology",
    "Which group can transform incoming sunlight into chemical energy for a food web?",
    [
      "Primary consumers",
      "Photosynthetic primary producers",
      "Secondary consumers",
      "Decomposers"
    ],
    1,
    "Photosynthetic primary producers store light energy in organic molecules."
  ],
  [
    "organism",
    "When leaf stomata close on a hot, dry day, which immediate effect is most likely?",
    [
      "Increased carbon dioxide entry",
      "Increased evaporative water loss",
      "Reduced water loss and reduced carbon dioxide entry",
      "Higher uptake of sunlight by roots"
    ],
    2,
    "Closing the pores limits diffusion of both outgoing water vapor and incoming carbon dioxide."
  ],
  [
    "organism",
    "Which response is negative feedback to increasing body temperature?",
    [
      "Sweating that further raises body temperature",
      "Increased heat production by shivering",
      "Reduced skin blood flow that decreases heat loss",
      "Increased sweating, cooling the body as water evaporates"
    ],
    3,
    "Evaporating sweat takes heat away from the body, countering the initial temperature rise."
  ],
  [
    "waves",
    "An ideal mass–spring oscillator has mass m and spring constant k. What happens to its period if its mass is multiplied by four?",
    [
      "Halves",
      "Stays fixed",
      "Doubles",
      "Quadruples"
    ],
    2,
    "T = 2π√(m/k), so multiplying the mass by four multiplies the period by two.",
    [
      "ap-physics-1",
      "ap-physics-c-mechanics",
      "natural-sciences"
    ]
  ],
  [
    "waves",
    "A pendulum of length L swings through a small angle. If L is increased to 9L with gravity unchanged, how does its period change?",
    [
      "Increases by a factor of 3",
      "Increases by a factor of 9",
      "Decreases by a factor of 3",
      "Does not change"
    ],
    0,
    "In the small-angle model T = 2π√(L/g), so the new period is √9 times the old period.",
    [
      "ap-physics-1",
      "ap-physics-c-mechanics",
      "natural-sciences"
    ]
  ],
  [
    "mechanics",
    "A particle’s velocity is v(t) = 2t² − 3t in m/s. What is its displacement from t = 0 to t = 3 s?",
    [
      "4.5 m",
      "18 m",
      "9 m",
      "−4.5 m"
    ],
    0,
    "Integrate velocity: [(2/3)t³ − (3/2)t²] from 0 to 3 gives 18 − 13.5 = 4.5 m.",
    [
      "ap-physics-c-mechanics"
    ]
  ],
  [
    "rotation",
    "A uniform slender rod of length L and mass M is attached to a frictionless axle at one end, perpendicular to the rod. What is its moment of inertia?",
    [
      "ML²",
      "ML²/2",
      "ML²/3",
      "ML²/12"
    ],
    2,
    "With dm = (M/L)dx, the integral of x² dm from 0 to L is ML²/3.",
    [
      "ap-physics-c-mechanics"
    ]
  ],
  [
    "electricity",
    "Inside an infinite nonconducting solid cylinder of uniform charge density ρ, how does the magnitude of the electric field depend on distance r from the axis?",
    [
      "It is constant",
      "It is proportional to r",
      "It is proportional to 1/r",
      "It is proportional to 1/r²"
    ],
    1,
    "For a coaxial Gaussian cylinder, enclosed charge scales as r² and side area as r. Gauss’s law gives E = ρr/(2ε₀).",
    [
      "ap-physics-c-electricity-and-magnetism"
    ]
  ],
  [
    "magnetism",
    "Magnetic flux through one loop follows Φ(t) = 0.8t² Wb with t in seconds. What is the induced emf magnitude at t = 3 s?",
    [
      "2.4 V",
      "7.2 V",
      "1.6 V",
      "4.8 V"
    ],
    3,
    "Faraday’s law gives |dΦ/dt| = 1.6t = 4.8 V at t = 3 s.",
    [
      "ap-physics-c-electricity-and-magnetism"
    ]
  ],
  [
    "functions",
    "The function h(x) = 4 sin(3x) + 2 models a periodic displacement, with x in radians. What is its period?",
    [
      "2π/3",
      "2π",
      "3π",
      "π/3"
    ],
    0,
    "The sine argument changes by 2π when x increases by 2π/3."
  ],
  [
    "functions",
    "For r(x) = (2x² + 1)/(x² − 4), what is its horizontal asymptote?",
    [
      "y = 0",
      "y = 1",
      "y = 2",
      "There is none"
    ],
    2,
    "The numerator and denominator have equal degree. Their leading coefficient ratio is 2."
  ],
  [
    "statistics",
    "A two-sided 95% confidence interval for a population proportion is (0.42, 0.48). What would the corresponding two-sided 5% test conclude about H₀: p = 0.50?",
    [
      "Reject H₀",
      "Fail to reject H₀",
      "Accept H₀ as true",
      "Insufficient information even with corresponding methods"
    ],
    0,
    "With matching confidence interval and test methods, a null value outside the interval is rejected."
  ],
  [
    "statistics",
    "A regression predicts score = 61 + 4.5 × hours. An observed score is 79 at 3 hours. What is the residual?",
    [
      "−4.5",
      "4.5",
      "74.5",
      "13.5"
    ],
    1,
    "Predicted score is 74.5. Residual is observed minus predicted, 79 − 74.5 = 4.5."
  ],
  [
    "cell",
    "A diploid plant cell contains eight chromosomes in G₁. Immediately after S phase, before chromosome separation, how many chromatids does it have?",
    [
      "4",
      "8",
      "16",
      "32"
    ],
    2,
    "Each of the eight chromosomes now contains two sister chromatids, for 16 total."
  ],
  [
    "ecology",
    "A greenhouse study assigns equal numbers of identical seedlings at random to three light levels. Why should it keep temperature constant?",
    [
      "To remove random variation in growth completely",
      "To prevent temperature from varying with light level",
      "To ensure one group always grows fastest",
      "To guarantee results apply to every species"
    ],
    1,
    "Controlling temperature reduces the risk that differences in growth reflect temperature rather than light."
  ],
  [
    "metabolism",
    "In a bench simulation, identical samples yield 3, 6 and 10 oxygen units at low, medium and high light intensity. One run is available per level. Which conclusion is supported?",
    [
      "Oxygen output rose with light in these observations",
      "High light always doubles oxygen output",
      "These data establish the maximum photosynthetic rate",
      "The smallest output proves light was not limiting"
    ],
    0,
    "The three observed outputs rise with light. One run per level cannot establish a universal response or maximum."
  ],
  [
    "integrals",
    "If y′ = 2xy and y(0) = 3, which function solves the initial-value problem?",
    [
      "3e²ˣ",
      "3 + x²",
      "3 exp(x²)",
      "e³ˣ²"
    ],
    2,
    "Separation gives ln|y| = x² + C. The positive initial value gives y = 3 exp(x²)."
  ],
  [
    "series",
    "What is the coefficient of x³ in the Maclaurin series for e²ˣ?",
    [
      "2/3",
      "4/3",
      "8",
      "1/6"
    ],
    1,
    "The x³ term is (2x)³/3! = (8/6)x³."
  ],
  [
    "thermo",
    "An ideal gas is heated at constant volume. Which statement about the work it does on its surroundings is correct?",
    [
      "It is zero",
      "It is positive",
      "It is negative",
      "It equals P times its full volume"
    ],
    0,
    "Pressure–volume work is the integral of P dV. The volume does not change."
  ],
  [
    "optics",
    "A light ray passes from air into glass at an oblique angle. Which quantity stays the same across the boundary?",
    [
      "Speed",
      "Wavelength",
      "Frequency",
      "Angle to the normal"
    ],
    2,
    "The frequency is fixed by the source; speed and wavelength decrease in glass."
  ],
  [
    "limits",
    "What is lim as x → 2 of (x³ − 8)/(x − 2)?",
    [
      "4",
      "6",
      "8",
      "12"
    ],
    3,
    "Factor x³ − 8 = (x − 2)(x² + 2x + 4), then evaluate the remaining polynomial at 2.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    1
  ],
  [
    "limits",
    "Let f(x) = 2x + a for x < 3 and f(x) = x² − a for x ≥ 3. For which a is f continuous at x = 3?",
    [
      "3/2",
      "−3/2",
      "3",
      "−3"
    ],
    0,
    "The two expressions agree at 3 if 6 + a = 9 − a, so a = 3/2.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    1
  ],
  [
    "limits",
    "What is lim as x → 0 of x² sin(1/x)?",
    [
      "−1",
      "0",
      "1",
      "Does not exist"
    ],
    1,
    "The expression lies between −x² and x². Both bounds approach zero.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    1
  ],
  [
    "limits",
    "What is lim as x → −∞ of √(4x² + 1)/x?",
    [
      "−∞",
      "2",
      "−2",
      "0"
    ],
    2,
    "Factor |x| out of the root. For negative x, |x|/x = −1; the remaining root approaches 2.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    1
  ],
  [
    "limits",
    "A continuous function on [0, 4] satisfies f(0) = −2, f(2) = 3, and f(4) = −1. What is guaranteed?",
    [
      "Exactly two zeros in (0, 4)",
      "At least one zero in (0, 2) and one in (2, 4)",
      "A zero at x = 1",
      "A zero where the derivative is zero"
    ],
    1,
    "The Intermediate Value Theorem applies separately on [0, 2] and [2, 4]. It does not fix the number of zeros.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    1
  ],
  [
    "derivatives",
    "For a differentiable function f, what is lim as h → 0 of [f(3 + 2h) − f(3)]/h?",
    [
      "f′(3)",
      "f′(6)",
      "2f′(3)",
      "f′(3)/2"
    ],
    2,
    "Set k = 2h. Then 1/h = 2/k, so this is twice the derivative limit at 3.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    2
  ],
  [
    "derivatives",
    "If f(x) = (x² + 1) sin x, what is f′(π/2)?",
    [
      "0",
      "1",
      "π/2",
      "π"
    ],
    3,
    "The product gives 2x sin x + (x² + 1) cos x. At π/2 the second term vanishes.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    2
  ],
  [
    "derivatives",
    "If f(x) = (2x + 1)/(x − 2), what is f′(3)?",
    [
      "−5",
      "5",
      "−7",
      "2"
    ],
    0,
    "The quotient rule yields −5/(x − 2)², which equals −5 at x = 3.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    2
  ],
  [
    "derivatives",
    "Let f(x) = |x² − 4|. At which points does f fail to be differentiable?",
    [
      "0 only",
      "−2 only",
      "−2 and 2 only",
      "−2, 0, and 2"
    ],
    2,
    "At ±2 the sign changes and the one-sided derivatives disagree. Elsewhere f agrees locally with a polynomial.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    2
  ],
  [
    "derivatives",
    "If f(x) = x^(−2) + 3eˣ, what is f′(1)?",
    [
      "−2 + 3e",
      "2 + 3e",
      "−2 + 3",
      "−1 + 3e"
    ],
    0,
    "The derivative is −2x^(−3) + 3eˣ. Substituting x = 1 gives −2 + 3e.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    2
  ],
  [
    "derivatives",
    "If g(x) = exp(sin x), what is g′(π/3)?",
    [
      "exp(√3/2)",
      "(√3/2) exp(1/2)",
      "(1/2) exp(√3/2)",
      "(1/2) exp(1/2)"
    ],
    2,
    "The chain rule gives exp(sin x) cos x. At π/3, sin x = √3/2 and cos x = 1/2.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    3
  ],
  [
    "derivatives",
    "On the curve x² + xy + y² = 7, what is dy/dx at (1, 2)?",
    [
      "−5/4",
      "−4/5",
      "4/5",
      "−2"
    ],
    1,
    "Implicit differentiation gives (x + 2y)y′ = −(2x + y). At (1, 2) this yields −4/5.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    3
  ],
  [
    "derivatives",
    "A differentiable one-to-one function f satisfies f(2) = 5 and f′(2) = 4. What is (f⁻¹)′(5)?",
    [
      "1/5",
      "1/2",
      "4",
      "1/4"
    ],
    3,
    "The inverse derivative at 5 is the reciprocal of f′ at f⁻¹(5) = 2, or 1/4.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    3
  ],
  [
    "derivatives",
    "What is the derivative of arctan(3x²) at x = 1?",
    [
      "3/5",
      "1/10",
      "6/5",
      "3/10"
    ],
    0,
    "The derivative is 6x/(1 + 9x⁴), and its value at x = 1 is 6/10.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    3
  ],
  [
    "derivatives",
    "If h(x) = [f(x)]³, f(1) = 2, f′(1) = −1, and f″(1) = 3, what is h″(1)?",
    [
      "24",
      "36",
      "48",
      "−24"
    ],
    2,
    "Differentiate h′ = 3f²f′ to get h″ = 6f(f′)² + 3f²f″. Substituting gives 12 + 36 = 48.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    3
  ],
  [
    "derivatives",
    "A particle has position s(t) = t³ − 4t² + 2t meters. What is its speed at t = 2 seconds?",
    [
      "−2 m/s",
      "0 m/s",
      "2 m/s",
      "6 m/s"
    ],
    2,
    "Velocity is 3t² − 8t + 2, which is −2 at t = 2. Speed is its magnitude, 2 m/s.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    4
  ],
  [
    "derivatives",
    "A sphere’s radius increases at 0.2 cm/s. At radius 5 cm, how fast is its volume increasing?",
    [
      "5π cm³/s",
      "10π cm³/s",
      "20π cm³/s",
      "100π cm³/s"
    ],
    2,
    "From V = (4/3)πr³, dV/dt = 4πr²(dr/dt) = 4π(25)(0.2) = 20π.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    4
  ],
  [
    "derivatives",
    "Using the linearization of √x at x = 25, estimate √26.",
    [
      "5.01",
      "5.1",
      "5.2",
      "5.5"
    ],
    1,
    "The slope at 25 is 1/10. The linear estimate is 5 + (1/10)(26 − 25) = 5.1.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    4
  ],
  [
    "derivatives",
    "Water volume V(t) is measured in liters, with t in minutes. If V′(8) = −0.6, what follows?",
    [
      "Exactly 0.6 liter remained at minute 8",
      "Exactly 0.6 liter drained in the eighth minute",
      "The average loss over eight minutes was 0.6 liter per minute",
      "At minute 8, volume was decreasing at 0.6 liter per minute"
    ],
    3,
    "The derivative is an instantaneous rate, not a volume or a change over a whole minute.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    4
  ],
  [
    "limits",
    "What is lim as x → 0 of [exp(2x) − 1 − 2x]/x²?",
    [
      "0",
      "1",
      "2",
      "4"
    ],
    2,
    "The limit is of 0/0 form at first and after one derivative. Applying L’Hôpital twice gives 4 exp(2x)/2 → 2.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    4
  ],
  [
    "derivatives",
    "For which x does f(x) = x³ − 6x² + 9x have a local maximum?",
    [
      "0",
      "1",
      "2",
      "3"
    ],
    1,
    "f′(x) = 3(x − 1)(x − 3). Its sign changes from positive to negative at x = 1.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    5
  ],
  [
    "derivatives",
    "Which x satisfies the Mean Value Theorem conclusion for f(x) = √x on [1, 9]?",
    [
      "2",
      "3",
      "4",
      "5"
    ],
    2,
    "The secant slope is 1/4. Solving f′(x) = 1/(2√x) = 1/4 gives x = 4.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    5
  ],
  [
    "derivatives",
    "Let f″(x) = (x − 1)²(x + 2) on the real line. Where does f have an inflection point?",
    [
      "−2 only",
      "1 only",
      "−2 and 1",
      "Neither −2 nor 1"
    ],
    0,
    "The square factor does not change sign at 1. The factor x + 2 changes sign at −2, changing concavity there.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    5
  ],
  [
    "derivatives",
    "A rectangle has lower corners on the x-axis and upper corners on y = 12 − x², symmetric about the y-axis. What is its maximum area?",
    [
      "24",
      "28",
      "36",
      "32"
    ],
    3,
    "For half-width a, area is 2a(12 − a²). On the allowed interval, its derivative changes from positive to negative at a = 2, yielding area 32.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    5
  ],
  [
    "derivatives",
    "A differentiable function satisfies f(2) = 5, f(3) = 7, and 1 ≤ f′(x) ≤ 3 on [2, 4]. Which value cannot equal f(4)?",
    [
      "8",
      "9",
      "10",
      "11"
    ],
    3,
    "The Mean Value Theorem on [3, 4] gives 1 ≤ f(4) − 7 ≤ 3. Thus f(4) lies in [8, 10].",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    5
  ],
  [
    "integrals",
    "For F(x) = ∫ from 1 to x² of cos(t²) dt, what is F′(x)?",
    [
      "cos(x⁴)",
      "2x cos(x⁴)",
      "2x cos(x²)",
      "−4x³ sin(x⁴)"
    ],
    1,
    "The Fundamental Theorem evaluates cos(t²) at t = x², and the chain rule supplies the factor 2x.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    6
  ],
  [
    "integrals",
    "At x = 0, 1, 3, the corresponding f(x) values are 2, 4, 5. What is the trapezoidal approximation to ∫ from 0 to 3 of f(x) dx using those two intervals?",
    [
      "7.5",
      "10.5",
      "12",
      "13.5"
    ],
    2,
    "The widths are 1 and 2. Add (1)(2 + 4)/2 and (2)(4 + 5)/2 to get 12.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    6
  ],
  [
    "integrals",
    "What is ∫ from 0 to 2 of x√(1 + x²) dx?",
    [
      "(5√5 − 1)/3",
      "(5√5 − 1)/2",
      "(√5 − 1)/3",
      "(5√5 + 1)/3"
    ],
    0,
    "Set u = 1 + x², so x dx = du/2 and the limits become 1 and 5. Evaluate u^(3/2)/3 at those limits.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    6
  ],
  [
    "integrals",
    "The integral of f from 0 to 2 is −3, and its integral from 0 to 5 is 4. What is the integral of 2f(x) − 1 from 2 to 5?",
    [
      "5",
      "8",
      "14",
      "11"
    ],
    3,
    "The integral of f from 2 to 5 is 4 − (−3) = 7. Area from the constant term is −3. Together they give 2(7) − 3 = 11.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    6
  ],
  [
    "integrals",
    "A pump fills a tank at 8 + 2t liters per hour while a leak drains 3t liters per hour. It starts with 10 liters. How much does it hold after 4 hours?",
    [
      "24 L",
      "34 L",
      "42 L",
      "58 L"
    ],
    1,
    "Integrating the net rate 8 − t from 0 to 4 gives 24 L. Adding the initial 10 L yields 34 L.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    6
  ],
  [
    "derivatives",
    "A solution curve satisfies dy/dx = x(2 − y). What is its tangent slope at (−2, 3)?",
    [
      "−6",
      "−2",
      "2",
      "6"
    ],
    2,
    "Substitute the point: (−2)(2 − 3) = 2.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    7
  ],
  [
    "integrals",
    "Which function solves y′ = 3x²y and satisfies y(0) = 2?",
    [
      "2 exp(x³)",
      "2 exp(3x²)",
      "exp(2x³)",
      "x³ + 2"
    ],
    0,
    "Separate variables: ln|y| = x³ + C. The initial value selects y = 2 exp(x³).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    7
  ],
  [
    "integrals",
    "For the solution of dy/dx = (3x²)/(2y) with y(1) = 2, what is y(2)?",
    [
      "√8",
      "8",
      "11",
      "√11"
    ],
    3,
    "Integrate 2y dy = 3x² dx to get y² = x³ + C. Substituting x = 1 gives C = 3; take the positive root.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    7
  ],
  [
    "derivatives",
    "A solution satisfies y′ = 5 − 2y and y(0) = 4. How does it behave at t = 0?",
    [
      "Increasing and concave down",
      "Decreasing and concave up",
      "Increasing and concave up",
      "Decreasing and concave down"
    ],
    1,
    "At t = 0, y′ = 5 − 8 = −3. Then y″ = −2y′ = 6, so it is decreasing and concave up.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    7
  ],
  [
    "derivatives",
    "A dye’s amount decreases at a rate proportional to the amount present. It starts at 80 g and is 40 g after 6 minutes. How much remains after 15 minutes?",
    [
      "10 g",
      "20 g",
      "10√2 g",
      "80/3 g"
    ],
    2,
    "The half-life is six minutes. After 15 minutes, the amount is 80(1/2)^(15/6) = 10√2 g.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    7
  ],
  [
    "integrals",
    "Find the area enclosed by y = x² and y = 2x.",
    [
      "4/3",
      "2/3",
      "8/3",
      "4"
    ],
    0,
    "The curves meet at 0 and 2. Integrate upper minus lower, 2x − x², over that interval to get 4/3.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    8
  ],
  [
    "integrals",
    "A particle moves along a line with velocity v(t) = t − 2 for 0 ≤ t ≤ 5. What is the total distance traveled?",
    [
      "5/2",
      "9/2",
      "25/2",
      "13/2"
    ],
    3,
    "Integrate |t − 2|, which gives two triangular areas, 2 and 9/2. The total is 13/2.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    8
  ],
  [
    "integrals",
    "The region bounded by y = √x, y = 0, and x = 4 is revolved about the x-axis. What is its volume?",
    [
      "4π",
      "8π",
      "16π",
      "32π/3"
    ],
    1,
    "Disks have radius √x and area πx. The integral of πx from 0 to 4 gives 8π.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    8
  ],
  [
    "integrals",
    "A solid has base 0 ≤ x ≤ 2 and 0 ≤ y ≤ 2 − x. Cross sections perpendicular to the x-axis are squares with sides spanning the base. What is the volume?",
    [
      "2",
      "4/3",
      "8/3",
      "4"
    ],
    2,
    "Each square has side 2 − x. Integrate (2 − x)² from 0 to 2 to get 8/3.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    8
  ],
  [
    "integrals",
    "Find the average value of f(x) = 3x² on [1, 3].",
    [
      "13",
      "9",
      "26",
      "27"
    ],
    0,
    "The integral [x³] from 1 to 3 equals 26. Divide by the interval length, 2, to get 13.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    8
  ],
  [
    "parametric",
    "A curve has x=t²+1 and y=t³−t. What is dy/dx at t=2?",
    [
      "11/4",
      "4/11",
      "11/2",
      "3/4"
    ],
    0,
    "Divide dy/dt=3t²−1 by dx/dt=2t, which evaluate to 11 and 4.",
    [
      "ap-calculus-bc"
    ],
    9
  ],
  [
    "parametric",
    "For x=t² and y=t³, what is d²y/dx² at t=2?",
    [
      "3/8",
      "3/4",
      "3/2",
      "3"
    ],
    0,
    "First dy/dx=3t/2. Differentiate with respect to t and divide by dx/dt=2t.",
    [
      "ap-calculus-bc"
    ],
    9
  ],
  [
    "parametric",
    "For x=t²−1 and y=t²−4t, at what t does the curve have a horizontal tangent?",
    [
      "2",
      "0",
      "1",
      "4"
    ],
    0,
    "A horizontal tangent needs dy/dt=2t−4=0 and dx/dt=2t≠0.",
    [
      "ap-calculus-bc"
    ],
    9
  ],
  [
    "parametric",
    "What is the length of x=3t, y=4t on 0≤t≤2?",
    [
      "10",
      "5",
      "14",
      "√14"
    ],
    0,
    "The constant speed is √(3²+4²)=5. Integrate over a time interval of length 2.",
    [
      "ap-calculus-bc"
    ],
    9
  ],
  [
    "parametric",
    "A particle’s velocity is v(t)=⟨2t,3t²⟩ and its position at t=0 is ⟨1,−1⟩. What is its position at t=2?",
    [
      "⟨5,7⟩",
      "⟨4,8⟩",
      "⟨5,11⟩",
      "⟨3,5⟩"
    ],
    0,
    "Integrate the velocity to get displacement ⟨4,8⟩, then add the initial position.",
    [
      "ap-calculus-bc"
    ],
    9
  ],
  [
    "parametric",
    "A particle has r(t)=⟨t²,t³⟩. What is its speed at t=1?",
    [
      "√13",
      "5",
      "13",
      "√5"
    ],
    0,
    "At t=1 the velocity is ⟨2,3⟩; its magnitude is √13.",
    [
      "ap-calculus-bc"
    ],
    9
  ],
  [
    "parametric",
    "For the polar curve r=2cos θ, what is dy/dx at θ=π/4?",
    [
      "0",
      "1",
      "−1",
      "Undefined"
    ],
    0,
    "In Cartesian coordinates x=1+cos(2θ), y=sin(2θ). At π/4 the θ-derivatives are −2 and 0.",
    [
      "ap-calculus-bc"
    ],
    9
  ],
  [
    "parametric",
    "What area is enclosed by the polar curve r=2cos θ?",
    [
      "π",
      "2π",
      "4π",
      "π/2"
    ],
    0,
    "The equation describes the circle (x−1)²+y²=1, with area π.",
    [
      "ap-calculus-bc"
    ],
    9
  ],
  [
    "parametric",
    "What area lies inside r=2 and outside r=1 for 0≤θ≤π/3?",
    [
      "π/2",
      "π/3",
      "π",
      "3π/2"
    ],
    0,
    "Integrate (1/2)(4−1) over an angle of π/3.",
    [
      "ap-calculus-bc"
    ],
    9
  ],
  [
    "parametric",
    "What area is swept between the pole and r=θ² for 0≤θ≤1?",
    [
      "1/10",
      "1/5",
      "1/6",
      "1/3"
    ],
    0,
    "Integrate one half of r², or θ⁴/2, from 0 to 1.",
    [
      "ap-calculus-bc"
    ],
    9
  ],
  [
    "series",
    "What is the sum of Σ from n=0 to ∞ of 3(−1/2)ⁿ?",
    [
      "2",
      "6",
      "3/2",
      "−6"
    ],
    0,
    "The geometric sum is 3/(1+1/2)=2.",
    [
      "ap-calculus-bc"
    ],
    10
  ],
  [
    "series",
    "Which describes Σ from n=1 to ∞ of (−1)ⁿ⁻¹/n?",
    [
      "Conditionally convergent",
      "Absolutely convergent",
      "Divergent by the term test",
      "Divergent by comparison with Σ 1/n²"
    ],
    0,
    "The alternating series test gives convergence, but the absolute-value series is harmonic and diverges.",
    [
      "ap-calculus-bc"
    ],
    10
  ],
  [
    "series",
    "What is the radius of convergence of Σ from n=1 to ∞ of n(x−2)ⁿ/5ⁿ?",
    [
      "5",
      "2",
      "1/5",
      "7"
    ],
    0,
    "The limiting ratio of consecutive absolute terms is the distance from x to 2 divided by 5.",
    [
      "ap-calculus-bc"
    ],
    10
  ],
  [
    "series",
    "What is the interval of convergence of Σ from n=1 to ∞ of xⁿ/(n·3ⁿ)?",
    [
      "[−3,3)",
      "(−3,3)",
      "[−3,3]",
      "(−3,3]"
    ],
    0,
    "The radius is 3. At −3 the series is alternating harmonic; at 3 it is harmonic and diverges.",
    [
      "ap-calculus-bc"
    ],
    10
  ],
  [
    "series",
    "What is the degree-3 Maclaurin polynomial for e^(2x)?",
    [
      "1+2x+2x²+4x³/3",
      "1+2x+x²+x³/3",
      "1+2x+4x²+8x³",
      "1+2x+2x²+8x³/3"
    ],
    0,
    "Substitute 2x into 1+u+u²/2!+u³/3!.",
    [
      "ap-calculus-bc"
    ],
    10
  ],
  [
    "series",
    "What is the coefficient of x⁵ in the Maclaurin series for sin(2x)?",
    [
      "4/15",
      "1/120",
      "−4/15",
      "8/15"
    ],
    0,
    "The fifth-degree term is (2x)⁵/5!, with coefficient 32/120.",
    [
      "ap-calculus-bc"
    ],
    10
  ],
  [
    "series",
    "For S=Σ from n=1 to ∞ of (−1)ⁿ⁻¹/n², what error bound does the alternating-series remainder theorem give after four terms?",
    [
      "1/25",
      "1/16",
      "1/5",
      "1/125"
    ],
    0,
    "The absolute error is at most the first omitted term’s magnitude, 1/5².",
    [
      "ap-calculus-bc"
    ],
    10
  ],
  [
    "series",
    "Which comparison proves that Σ from n=1 to ∞ of 1/(n²+3) converges?",
    [
      "1/(n²+3)≤1/n² and Σ 1/n² converges",
      "1/(n²+3)≤1/n and Σ 1/n diverges",
      "1/(n²+3)≥1/(4n²) and Σ 1/(4n²) converges",
      "1/(n²+3) tends to 0, which guarantees convergence"
    ],
    0,
    "A nonnegative series converges when bounded above termwise by a convergent series.",
    [
      "ap-calculus-bc"
    ],
    10
  ],
  [
    "series",
    "For −1<x<1, which expression equals Σ from n=1 to ∞ of n xⁿ⁻¹?",
    [
      "1/(1−x)²",
      "1/(1−x)",
      "x/(1−x)²",
      "−1/(1−x)²"
    ],
    0,
    "Differentiate the geometric series for 1/(1−x) term by term inside its convergence interval.",
    [
      "ap-calculus-bc"
    ],
    10
  ],
  [
    "series",
    "Using e^t≤e on [0,1], which bound follows directly from the Lagrange remainder theorem for the error of the degree-2 Maclaurin polynomial of eˣ at x=1?",
    [
      "e/6",
      "e/2",
      "e/24",
      "1/6"
    ],
    0,
    "The third derivative is e^t, bounded by e, and the third-order factor is 1³/3!.",
    [
      "ap-calculus-bc"
    ],
    10
  ],
  [
    "integrals",
    "What is the integral from 0 to 1 of x eˣ dx?",
    [
      "1",
      "e−1",
      "e",
      "e−2"
    ],
    0,
    "Integration by parts gives (x−1)eˣ as an antiderivative. Its endpoint difference is 0−(−1).",
    [
      "ap-calculus-bc"
    ],
    6
  ],
  [
    "integrals",
    "What is the improper integral from 1 to ∞ of 4/x³ dx?",
    [
      "2",
      "4",
      "1",
      "It diverges."
    ],
    0,
    "The antiderivative is −2/x². Its value at the upper limit approaches zero.",
    [
      "ap-calculus-bc"
    ],
    6
  ],
  [
    "integrals",
    "Use two Euler steps of size 0.5 for y′=x+y, y(0)=1. What is the estimate at x=1?",
    [
      "2.5",
      "2",
      "2.25",
      "3"
    ],
    0,
    "The first update is y=1+0.5(1)=1.5. The second uses slope 0.5+1.5=2, giving y=2.5.",
    [
      "ap-calculus-bc"
    ],
    7
  ],
  [
    "integrals",
    "For the logistic equation P′=0.4P(1−P/60), at what population is P′ greatest?",
    [
      "30",
      "15",
      "48",
      "60"
    ],
    0,
    "The growth rate is a downward parabola with zeros at P=0 and P=60, so the maximum is halfway between.",
    [
      "ap-calculus-bc"
    ],
    7
  ],
  [
    "integrals",
    "Which integral gives the arc length of y=x² from x=0 to x=1?",
    [
      "∫₀¹ √(1+4x²) dx",
      "∫₀¹ (1+4x²) dx",
      "∫₀¹ √(1+x⁴) dx",
      "∫₀¹ √(1+2x) dx"
    ],
    0,
    "Graph length uses √(1+(y′)²); here y′=2x.",
    [
      "ap-calculus-bc"
    ],
    8
  ],
  [
    "mechanics",
    "A cart’s velocity changes linearly from −2 m/s to +6 m/s over 4 s. What is its displacement?",
    [
      "+8 m",
      "+16 m",
      "+24 m",
      "−8 m"
    ],
    0,
    "Average velocity is (−2+6)/2=2 m/s. Multiply it by 4 s.",
    [
      "ap-physics-1"
    ],
    1
  ],
  [
    "mechanics",
    "Two balls leave the same horizontal ledge with horizontal speeds v and 2v. Neglect air resistance. What is the ratio of faster to slower horizontal ranges?",
    [
      "2:1",
      "4:1",
      "√2:1",
      "1:1"
    ],
    0,
    "The vertical motion and flight times are identical. Horizontal range scales with horizontal speed.",
    [
      "ap-physics-1"
    ],
    1
  ],
  [
    "mechanics",
    "An object has acceleration −3 m/s² and velocity −2 m/s at an instant. What is it doing?",
    [
      "Moving in the negative direction and speeding up",
      "Moving in the negative direction and slowing down",
      "Moving in the positive direction and speeding up",
      "Momentarily at rest"
    ],
    0,
    "Velocity is negative and acceleration has the same sign, increasing speed.",
    [
      "ap-physics-1"
    ],
    1
  ],
  [
    "mechanics",
    "Blocks of 2 kg and 3 kg touch on a frictionless level surface. A 15 N force pushes the 2 kg block toward the 3 kg block. What force does it exert on the 3 kg block?",
    [
      "9 N",
      "6 N",
      "15 N",
      "3 N"
    ],
    0,
    "The system accelerates at 15/5=3 m/s². The 3 kg block needs 9 N.",
    [
      "ap-physics-1"
    ],
    2
  ],
  [
    "mechanics",
    "The maximum speed without skidding on a flat circular road depends on radius r. What happens if r doubles and the friction coefficient stays fixed?",
    [
      "It is multiplied by √2.",
      "It doubles.",
      "It is halved.",
      "It does not change."
    ],
    0,
    "Static friction provides centripetal force, so v_max=√(μₛgr).",
    [
      "ap-physics-1"
    ],
    2
  ],
  [
    "mechanics",
    "A person stands on a scale in an elevator moving upward but slowing down. How does the reading compare with the person’s weight?",
    [
      "It is less than the weight.",
      "It is greater than the weight.",
      "It equals the weight.",
      "It must be zero."
    ],
    0,
    "Acceleration is downward, so the upward normal force is less than weight.",
    [
      "ap-physics-1"
    ],
    2
  ],
  [
    "mechanics",
    "A block starts and ends at rest while compressing an initially uncompressed spring 0.20 m. A person does 10 J of work and friction dissipates 6 J. What is the spring constant?",
    [
      "200 N/m",
      "100 N/m",
      "500 N/m",
      "800 N/m"
    ],
    0,
    "The spring stores 4 J. Solve 4=k(0.20)²/2.",
    [
      "ap-physics-1"
    ],
    3
  ],
  [
    "mechanics",
    "A motor lifts a 20 kg crate at 0.50 m/s at constant speed. With g=10 m/s² and no losses, what is the power?",
    [
      "100 W",
      "40 W",
      "200 W",
      "400 W"
    ],
    0,
    "The lifting force is 200 N. Power is Fv=100 W.",
    [
      "ap-physics-1"
    ],
    3
  ],
  [
    "mechanics",
    "A block starts at rest on either of two frictionless straight ramps with different lengths but equal vertical drops. What must match at the bottom?",
    [
      "Speed",
      "Elapsed time",
      "Normal force",
      "Acceleration along the ramp"
    ],
    0,
    "The same loss of gravitational potential energy becomes kinetic energy.",
    [
      "ap-physics-1"
    ],
    3
  ],
  [
    "mechanics",
    "A force rises linearly from 0 to 80 N in 0.020 s and falls linearly to 0 in 0.030 s, always in the same direction. What impulse does it deliver?",
    [
      "2.0 N·s",
      "1.6 N·s",
      "2.4 N·s",
      "4.0 N·s"
    ],
    0,
    "The area under the graph is a triangle with base 0.050 s and height 80 N.",
    [
      "ap-physics-1"
    ],
    4
  ],
  [
    "mechanics",
    "Two 1 kg carts with velocities +4 m/s and −2 m/s collide and stick. With negligible external impulse, what is their final velocity?",
    [
      "+1 m/s",
      "+2 m/s",
      "+3 m/s",
      "−1 m/s"
    ],
    0,
    "Total initial momentum is +2 kg·m/s, shared by 2 kg.",
    [
      "ap-physics-1"
    ],
    4
  ],
  [
    "mechanics",
    "A ball with initial downward speed v bounces straight upward at speed v. Compare its change in momentum magnitude with that of an identical ball that comes to rest on impact.",
    [
      "Twice as large",
      "The same",
      "Half as large",
      "Zero for the bouncing ball"
    ],
    0,
    "The bounce changes momentum from −mv to +mv, while stopping changes it from −mv to 0.",
    [
      "ap-physics-1"
    ],
    4
  ],
  [
    "rotation",
    "A beam pivots at its center. A 12 N downward force acts 0.30 m left of the pivot. What downward force 0.45 m right of the pivot balances its torque?",
    [
      "8 N",
      "18 N",
      "12 N",
      "4 N"
    ],
    0,
    "The opposite torques balance when 0.45F=0.30(12).",
    [
      "ap-physics-1"
    ],
    5
  ],
  [
    "rotation",
    "A wheel has rotational inertia 0.50 kg·m² and constant net torque 2.0 N·m. Starting at rest, what is its angular speed after 3.0 s?",
    [
      "12 rad/s",
      "4 rad/s",
      "3 rad/s",
      "1 rad/s"
    ],
    0,
    "The angular acceleration is 4 rad/s², so angular speed grows to 12 rad/s.",
    [
      "ap-physics-1"
    ],
    5
  ],
  [
    "rotation",
    "How can a student compare rotational inertias of two objects about the same axle?",
    [
      "Use the same net torque and compare angular accelerations.",
      "Use equal forces at different lever arms.",
      "Compare elapsed times at equal constant speeds with no torque data.",
      "Compare final angles after different torques without timing them."
    ],
    0,
    "Identical net torque makes angular acceleration inversely proportional to rotational inertia.",
    [
      "ap-physics-1"
    ],
    5
  ],
  [
    "rotation",
    "A skater halves their rotational inertia without external torque. How does rotational kinetic energy change?",
    [
      "It doubles.",
      "It halves.",
      "It stays constant.",
      "It quadruples."
    ],
    0,
    "L is conserved and K=L²/(2I). Pulling the arms inward takes work.",
    [
      "ap-physics-1"
    ],
    6
  ],
  [
    "rotation",
    "A uniform disk and a thin hoop roll without slipping from rest down identical ramps. Which has the larger translational speed at the bottom?",
    [
      "The disk",
      "The hoop",
      "They tie.",
      "Whichever is heavier"
    ],
    0,
    "The disk has lower I/(mR²), so a larger share of its energy becomes translational kinetic energy.",
    [
      "ap-physics-1"
    ],
    6
  ],
  [
    "rotation",
    "A 2 kg point mass moves at 3 m/s on a straight line that passes 0.50 m from the origin. What is its angular momentum magnitude about the origin?",
    [
      "3 kg·m²/s",
      "1.5 kg·m²/s",
      "6 kg·m²/s",
      "12 kg·m²/s"
    ],
    0,
    "Multiply momentum by the perpendicular distance from the origin to its line of motion.",
    [
      "ap-physics-1"
    ],
    6
  ],
  [
    "waves",
    "An ideal spring oscillator’s mass increases from m to 4m with no change to the spring. What happens to its period?",
    [
      "It doubles.",
      "It quadruples.",
      "It is halved.",
      "It is unchanged."
    ],
    0,
    "The period is proportional to the square root of the mass.",
    [
      "ap-physics-1"
    ],
    7
  ],
  [
    "waves",
    "At a turning point of ideal spring oscillation, which statement is true?",
    [
      "Speed is zero and acceleration magnitude is maximal.",
      "Speed is maximal and acceleration is zero.",
      "Speed and acceleration are both zero.",
      "Speed and acceleration are both maximal."
    ],
    0,
    "At maximal displacement, the mass reverses and the restoring force is largest.",
    [
      "ap-physics-1"
    ],
    7
  ],
  [
    "waves",
    "Identical pendulums swing by 2° and 4°. In the small-angle model, how do their periods compare?",
    [
      "They are equal.",
      "The 4° pendulum takes twice as long.",
      "The 4° pendulum takes half as long.",
      "They differ because gravity changes over the swings."
    ],
    0,
    "The small-angle period depends on length and gravitational acceleration, both identical.",
    [
      "ap-physics-1"
    ],
    7
  ],
  [
    "fluids",
    "A cube floats in water with 70% submerged. What percentage is submerged in liquid 1.4 times as dense as water?",
    [
      "50%",
      "70%",
      "98%",
      "35%"
    ],
    0,
    "Submerged fraction equals the ratio of cube density to liquid density, so divide 0.70 by 1.4.",
    [
      "ap-physics-1"
    ],
    8
  ],
  [
    "fluids",
    "In incompressible steady flow a pipe narrows from area A to A/3. What happens to fluid speed?",
    [
      "It triples.",
      "It decreases to one third.",
      "It increases ninefold.",
      "It stays the same."
    ],
    0,
    "Conservation of volume flow requires Av to stay constant.",
    [
      "ap-physics-1"
    ],
    8
  ],
  [
    "fluids",
    "In a stationary liquid of density ρ, Q is 0.30 m deeper than P. What is pQ − pP?",
    [
      "ρg(0.30 m)",
      "−ρg(0.30 m)",
      "Atmospheric pressure plus ρg(0.30 m)",
      "Zero if the walls are vertical"
    ],
    0,
    "Pressure rises by ρg per unit depth. Surface pressure cancels.",
    [
      "ap-physics-1"
    ],
    8
  ],
  [
    "thermo",
    "A sealed rigid container of ideal gas is heated from 300 K to 450 K. By what factor does its pressure change?",
    [
      "3/2",
      "2/3",
      "9/4",
      "1"
    ],
    0,
    "At fixed volume and amount, pressure is proportional to absolute temperature.",
    [
      "ap-physics-2"
    ],
    1
  ],
  [
    "thermo",
    "An ideal gas expands from V to 3V at constant pressure P. How much work does it do?",
    [
      "2PV",
      "3PV",
      "−2PV",
      "0"
    ],
    0,
    "The pressure–volume area is P(3V−V)=2PV.",
    [
      "ap-physics-2"
    ],
    1
  ],
  [
    "thermo",
    "Mix 100 g of water at 80 °C with 300 g at 20 °C in an ideal insulated container. What is the resulting temperature?",
    [
      "35 °C",
      "50 °C",
      "65 °C",
      "40 °C"
    ],
    0,
    "Equal specific heats imply 100(80−T)=300(T−20).",
    [
      "ap-physics-2"
    ],
    1
  ],
  [
    "electricity",
    "Equal positive charges occupy x=−a and x=+a. Taking V=0 at infinity, what are field and potential at the origin?",
    [
      "Zero field and positive potential",
      "Nonzero field and zero potential",
      "Zero field and zero potential",
      "Nonzero field and negative potential"
    ],
    0,
    "Opposing field vectors cancel; the two positive scalar potentials add.",
    [
      "ap-physics-2"
    ],
    2
  ],
  [
    "electricity",
    "A −2 nC particle moves from 10 V to 40 V. How does its potential energy change?",
    [
      "It decreases by 60 nJ.",
      "It increases by 60 nJ.",
      "It decreases by 15 nJ.",
      "It increases by 15 nJ."
    ],
    0,
    "Use ΔU=qΔV=(−2 nC)(30 V).",
    [
      "ap-physics-2"
    ],
    2
  ],
  [
    "electricity",
    "At distance r from a point charge, the field magnitude is E and potential relative to infinity is V. What are their values at 3r?",
    [
      "E/9 and V/3",
      "E/3 and V/3",
      "E/9 and V/9",
      "3E and 9V"
    ],
    0,
    "The field follows the inverse square of distance; potential follows its inverse.",
    [
      "ap-physics-2"
    ],
    2
  ],
  [
    "electricity",
    "A 12 V ideal battery powers a 2 Ω resistor in series with a parallel pair of 4 Ω resistors. What current flows through either 4 Ω resistor?",
    [
      "1.5 A",
      "3 A",
      "6 A",
      "0.75 A"
    ],
    0,
    "The pair has resistance 2 Ω. The current is 3 A before splitting equally.",
    [
      "ap-physics-2"
    ],
    3
  ],
  [
    "electricity",
    "A resistor alone across an ideal battery dissipates P. An identical resistor is added in series. What is the original resistor’s power now?",
    [
      "P/4",
      "P/2",
      "P",
      "2P"
    ],
    0,
    "Total resistance doubles, so current halves. The original resistor’s power scales with current squared.",
    [
      "ap-physics-2"
    ],
    3
  ],
  [
    "electricity",
    "An isolated charged capacitor’s capacitance doubles without leakage. What happens to its voltage?",
    [
      "It halves.",
      "It doubles.",
      "It stays fixed.",
      "It becomes zero."
    ],
    0,
    "Charge is fixed, and V=Q/C.",
    [
      "ap-physics-2"
    ],
    3
  ],
  [
    "magnetism",
    "A positive ion travels to the right through a magnetic field directed into the page. Which way does the force point?",
    [
      "Up the page",
      "Down the page",
      "Out of the page",
      "To the left"
    ],
    0,
    "For a positive charge, right crossed with into the page points up.",
    [
      "ap-physics-2"
    ],
    4
  ],
  [
    "magnetism",
    "An upward magnetic field through a closed horizontal conducting loop grows stronger. From above, which way does the induced current flow?",
    [
      "Clockwise",
      "Counterclockwise",
      "No current because the loop is stationary",
      "Either direction"
    ],
    0,
    "Its field opposes the upward increase. A clockwise current as seen from above gives a downward field.",
    [
      "ap-physics-2"
    ],
    4
  ],
  [
    "magnetism",
    "A positive particle follows a circle of radius r in a uniform magnetic field. What is the new radius if its speed doubles and field magnitude halves?",
    [
      "4r",
      "2r",
      "r",
      "r/4"
    ],
    0,
    "Magnetic and centripetal forces give r=mv/(qB); each change doubles the radius.",
    [
      "ap-physics-2"
    ],
    4
  ],
  [
    "optics",
    "Light goes from air into glass of index 1.50. Incidence is 30° from the normal. What is the sine of the refracted angle?",
    [
      "1/3",
      "1/2",
      "3/4",
      "1"
    ],
    0,
    "Snell’s law gives (1/1.50)sin 30°=1/3.",
    [
      "ap-physics-2"
    ],
    5
  ],
  [
    "optics",
    "An object lies within the focal length of a thin converging lens. What image does it form?",
    [
      "Virtual, upright, enlarged",
      "Real, inverted, enlarged",
      "Real, upright, reduced",
      "Virtual, inverted, reduced"
    ],
    0,
    "The image distance is negative, and the magnification is positive and greater than one.",
    [
      "ap-physics-2"
    ],
    5
  ],
  [
    "optics",
    "A ray travels from glass of index 1.50 to air. What is the sine of the critical angle from the normal?",
    [
      "2/3",
      "1/3",
      "3/4",
      "1"
    ],
    0,
    "At the critical angle the refracted ray is at 90°. Snell’s law gives 1/1.50.",
    [
      "ap-physics-2"
    ],
    5
  ],
  [
    "waves",
    "In a double-slit setup, only the slit separation doubles. How does bright-fringe spacing near the center change?",
    [
      "It halves.",
      "It doubles.",
      "It stays fixed.",
      "It falls to a quarter."
    ],
    0,
    "At small angles the spacing is λL/d.",
    [
      "ap-physics-2"
    ],
    6
  ],
  [
    "waves",
    "Two initially in-phase sound waves of equal amplitude reach a microphone with a path difference of half a wavelength. What happens?",
    [
      "Destructive interference",
      "Constructive interference",
      "A wave at twice the frequency",
      "A beat at the original frequency"
    ],
    0,
    "A half-wavelength path difference gives opposite phases and ideal cancellation.",
    [
      "ap-physics-2"
    ],
    6
  ],
  [
    "waves",
    "A fixed–fixed string has fundamental frequency 60 Hz. Which frequency has exactly three antinodes?",
    [
      "180 Hz",
      "90 Hz",
      "120 Hz",
      "240 Hz"
    ],
    0,
    "The nth harmonic has n antinodes and frequency n times the fundamental.",
    [
      "ap-physics-2"
    ],
    6
  ],
  [
    "modern",
    "Light above threshold strikes a metal. Its frequency increases at fixed irradiance. What happens to the maximum photoelectron kinetic energy?",
    [
      "It increases.",
      "It decreases.",
      "It stays unchanged.",
      "It becomes zero."
    ],
    0,
    "Maximum kinetic energy is hf minus the metal’s fixed work function.",
    [
      "ap-physics-2"
    ],
    7
  ],
  [
    "modern",
    "An atom drops from −1.5 eV to −4.0 eV. What is the emitted photon energy?",
    [
      "2.5 eV",
      "5.5 eV",
      "−2.5 eV",
      "4.0 eV"
    ],
    0,
    "The photon carries the positive difference between the initial and final energies.",
    [
      "ap-physics-2"
    ],
    7
  ],
  [
    "modern",
    "A sample contains 1,600 identical unstable nuclei. How many are expected to remain undecayed after three half-lives?",
    [
      "200",
      "400",
      "533",
      "800"
    ],
    0,
    "Apply three successive factors of one half.",
    [
      "ap-physics-2"
    ],
    7
  ],
  [
    "mechanics",
    "A particle’s position is x(t)=t³−6t²+9t meters. What total distance does it travel from 0 to 4 s?",
    [
      "12 m",
      "4 m",
      "8 m",
      "16 m"
    ],
    0,
    "Velocity changes sign at 1 s and 3 s. Positions at 0, 1, 3, and 4 s are 0, 4, 0, and 4 m.",
    [
      "ap-physics-c-mechanics"
    ],
    1
  ],
  [
    "mechanics",
    "A particle has v(t)=2t−t² in m/s. What is its displacement from 0 to 3 s?",
    [
      "0 m",
      "3 m",
      "−3 m",
      "9 m"
    ],
    0,
    "Integrating gives [t²−t³/3] from 0 to 3, which is zero.",
    [
      "ap-physics-c-mechanics"
    ],
    1
  ],
  [
    "mechanics",
    "A bead has x(t)=2t² and y(t)=t³ in meters. What is its speed at 1 s?",
    [
      "5 m/s",
      "7 m/s",
      "√13 m/s",
      "25 m/s"
    ],
    0,
    "The velocity components are 4 and 3 m/s, with magnitude 5 m/s.",
    [
      "ap-physics-c-mechanics"
    ],
    1
  ],
  [
    "mechanics",
    "A 2 kg cart starts at rest. A net force F(t)=6t² N acts along +x. What is its speed at 2 s?",
    [
      "8 m/s",
      "4 m/s",
      "12 m/s",
      "24 m/s"
    ],
    0,
    "Acceleration is 3t². Integrating gives v=t³.",
    [
      "ap-physics-c-mechanics"
    ],
    2
  ],
  [
    "mechanics",
    "A mass m starts with speed v₀ and experiences only a linear drag force whose component along its initial direction is −bv, with b positive. When does its speed reach v₀/4?",
    [
      "m ln(4)/b",
      "m/(4b)",
      "4m/b",
      "b ln(4)/m"
    ],
    0,
    "Solve m dv/dt=−bv to get v=v₀ exp(−bt/m), then set the exponential to 1/4.",
    [
      "ap-physics-c-mechanics"
    ],
    2
  ],
  [
    "mechanics",
    "A bead travels around a circle of radius 2 m with speed v(t)=3t in m/s. What is its acceleration magnitude at 1 s?",
    [
      "√117/2 m/s²",
      "9/2 m/s²",
      "3 m/s²",
      "15/2 m/s²"
    ],
    0,
    "Tangential and radial components are 3 and 9/2 m/s². They are perpendicular.",
    [
      "ap-physics-c-mechanics"
    ],
    2
  ],
  [
    "mechanics",
    "A force F(x)=6x−3x² N acts along x. What work does it do from x=0 to x=3 m?",
    [
      "0 J",
      "9 J",
      "−9 J",
      "27 J"
    ],
    0,
    "The integral is [3x²−x³] from 0 to 3, which equals zero.",
    [
      "ap-physics-c-mechanics"
    ],
    3
  ],
  [
    "mechanics",
    "A conservative force is F(x)=−8x³ in SI units. If U(0)=0, what is U at x=2 m?",
    [
      "32 J",
      "−32 J",
      "16 J",
      "64 J"
    ],
    0,
    "F=−dU/dx, so integrating 8x³ gives U=2x⁴.",
    [
      "ap-physics-c-mechanics"
    ],
    3
  ],
  [
    "mechanics",
    "A particle has v(t)=2t, x(0)=0, and F(x)=3x in SI units. What instantaneous power does this force deliver at 2 s?",
    [
      "48 W",
      "24 W",
      "16 W",
      "96 W"
    ],
    0,
    "Integrate velocity to get x=t². Then F=12 N and v=4 m/s at 2 s, so Fv=48 W.",
    [
      "ap-physics-c-mechanics"
    ],
    3
  ],
  [
    "mechanics",
    "A 3 kg object initially moves at −2 m/s. A force F(t)=12t(1−t) N acts from 0 to 1 s. What is the final momentum?",
    [
      "−4 kg·m/s",
      "−8 kg·m/s",
      "2 kg·m/s",
      "−2 kg·m/s"
    ],
    0,
    "The impulse is the time integral, 2 N·s. Add it to −6 kg·m/s.",
    [
      "ap-physics-c-mechanics"
    ],
    4
  ],
  [
    "mechanics",
    "A rod extends from x=0 to L with linear density λ(x)=Cx². Where is its center of mass?",
    [
      "3L/4",
      "L/2",
      "2L/3",
      "4L/5"
    ],
    0,
    "Divide the first mass moment CL⁴/4 by the mass CL³/3.",
    [
      "ap-physics-c-mechanics"
    ],
    4
  ],
  [
    "mechanics",
    "Two initially stationary carts push apart on a frictionless track. The first has twice the mass of the second. What is K₁/K₂ afterward?",
    [
      "1/2",
      "1/4",
      "1",
      "2"
    ],
    0,
    "Momentum magnitudes are equal and kinetic energy at fixed momentum is inversely proportional to mass.",
    [
      "ap-physics-c-mechanics"
    ],
    4
  ],
  [
    "rotation",
    "A rod from x=0 to L has density λ(x)=Cx and total mass M. Find its moment of inertia about a perpendicular axis through x=0.",
    [
      "ML²/2",
      "ML²/3",
      "ML²/4",
      "2ML²/3"
    ],
    0,
    "Integrate x²λ(x) to obtain CL⁴/4; the mass is CL²/2.",
    [
      "ap-physics-c-mechanics"
    ],
    5
  ],
  [
    "rotation",
    "A wheel with moment of inertia 4 kg·m² starts at rest. The net torque is 12t N·m. What angular displacement occurs in 2 s?",
    [
      "4 rad",
      "3 rad",
      "6 rad",
      "8 rad"
    ],
    0,
    "Angular acceleration is 3t. Integrating twice from rest gives θ−θ₀=t³/2.",
    [
      "ap-physics-c-mechanics"
    ],
    5
  ],
  [
    "rotation",
    "A rigid wheel starts with angular velocity 3 rad/s and slows under constant angular acceleration −2 rad/s². Through what angle does it turn before stopping?",
    [
      "2.25 rad",
      "1.50 rad",
      "4.50 rad",
      "0.75 rad"
    ],
    0,
    "It takes 1.5 s to stop. Average angular velocity is 1.5 rad/s, yielding 2.25 rad.",
    [
      "ap-physics-c-mechanics"
    ],
    5
  ],
  [
    "rotation",
    "A net torque τ(θ)=8θ N·m acts in the direction of increasing angle from θ=0 to 2 rad. What is the increase in rotational kinetic energy?",
    [
      "16 J",
      "8 J",
      "32 J",
      "4 J"
    ],
    0,
    "Integrate torque with respect to angle: [4θ²] from 0 to 2.",
    [
      "ap-physics-c-mechanics"
    ],
    6
  ],
  [
    "rotation",
    "A figure skater reduces rotational inertia to a third of its original value without external torque. What is the final-to-initial ratio of rotational kinetic energy?",
    [
      "3",
      "1/3",
      "1",
      "9"
    ],
    0,
    "Angular momentum is conserved, and K=L²/(2I).",
    [
      "ap-physics-c-mechanics"
    ],
    6
  ],
  [
    "rotation",
    "A solid disk rolls without slipping from rest down a height h without energy loss. What is its final speed?",
    [
      "√(4gh/3)",
      "√(2gh)",
      "√(gh)",
      "√(2gh/3)"
    ],
    0,
    "I=mR²/2 and ω=v/R give mgh=mv²/2+mv²/4.",
    [
      "ap-physics-c-mechanics"
    ],
    6
  ],
  [
    "waves",
    "An oscillator obeys x(t)=A cos(ωt). What fraction of its total energy is kinetic when x=A/3?",
    [
      "8/9",
      "1/9",
      "1/3",
      "2/3"
    ],
    0,
    "Potential energy scales as displacement squared, so it accounts for 1/9.",
    [
      "ap-physics-c-mechanics"
    ],
    7
  ],
  [
    "waves",
    "A mass m moves in U(x)=U₀+a(x−1)²+b(x−1)⁴, with a and b positive. What is its small-oscillation angular frequency near x=1?",
    [
      "√(2a/m)",
      "√(a/m)",
      "√(4b/m)",
      "√(2b/m)"
    ],
    0,
    "The local linear restoring force is −2a(x−1), so the effective spring constant is 2a.",
    [
      "ap-physics-c-mechanics"
    ],
    7
  ],
  [
    "waves",
    "An oscillator has x(0)=0 and v(0)=−v₀, where v₀ is positive. Which function satisfies both and has angular frequency ω?",
    [
      "−(v₀/ω) sin(ωt)",
      "(v₀/ω) sin(ωt)",
      "−(v₀/ω) cos(ωt)",
      "−v₀ω sin(ωt)"
    ],
    0,
    "Sine vanishes at t=0. Its coefficient times ω must equal −v₀.",
    [
      "ap-physics-c-mechanics"
    ],
    7
  ],
  [
    "electricity",
    "A uniformly charged insulating sphere of radius R has volume charge density ρ>0. What is the field at r=R/2?",
    [
      "ρR/(6ε₀) outward",
      "ρR/(3ε₀) outward",
      "ρR/(2ε₀) outward",
      "Zero"
    ],
    0,
    "Gauss’s law gives E=ρr/(3ε₀) inside.",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    1
  ],
  [
    "electricity",
    "A point charge q lies at the center of a cube. What outward electric flux crosses one face?",
    [
      "q/(6ε₀)",
      "q/(4ε₀)",
      "q/ε₀",
      "Zero"
    ],
    0,
    "Total outward flux is q/ε₀; symmetry divides it among six faces.",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    1
  ],
  [
    "electricity",
    "What is the electric field magnitude above a single infinite nonconducting sheet with uniform positive surface charge density σ in vacuum?",
    [
      "σ/(2ε₀)",
      "σ/ε₀",
      "2σ/ε₀",
      "Zero"
    ],
    0,
    "A Gaussian pillbox encloses σA and has two equal faces carrying outward flux.",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    1
  ],
  [
    "electricity",
    "Along x, Eₓ(x)=4x³ in SI units. What is V(2 m)−V(1 m)?",
    [
      "−15 V",
      "15 V",
      "−16 V",
      "−7 V"
    ],
    0,
    "The potential difference is the negative of [x⁴] from 1 to 2.",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    2
  ],
  [
    "electricity",
    "A charge +q is at x=−a and −q is at x=+a. What is the potential and field at the origin, with zero potential at infinity?",
    [
      "V=0 and the field points in +x",
      "V=0 and the field is zero",
      "V>0 and the field is zero",
      "V=0 and the field points in −x"
    ],
    0,
    "The scalar potentials cancel. Both electric fields point toward +x.",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    2
  ],
  [
    "electricity",
    "In a region V(x,y)=3x²−4xy in SI units. What is Eᵧ at (2,1)?",
    [
      "8 V/m",
      "−8 V/m",
      "4 V/m",
      "−4 V/m"
    ],
    0,
    "Compute −∂V/∂y=4x.",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    2
  ],
  [
    "electricity",
    "A charged parallel-plate capacitor is disconnected from its battery. Plate separation doubles with area unchanged. What happens to stored energy, neglecting fringing?",
    [
      "It doubles.",
      "It halves.",
      "It is unchanged.",
      "It quadruples."
    ],
    0,
    "Q stays fixed and capacitance halves. U=Q²/(2C) therefore doubles.",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    3
  ],
  [
    "electricity",
    "A neutral conductor encloses a cavity holding an isolated charge +q. What net charge appears on its outer surface?",
    [
      "+q",
      "−q",
      "0",
      "+2q"
    ],
    0,
    "A Gaussian surface in the conducting metal requires −q on the cavity wall. The conductor stays neutral.",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    3
  ],
  [
    "electricity",
    "How much energy is stored when a 4 μF capacitor is charged from zero to 6 μC?",
    [
      "4.5 μJ",
      "9 μJ",
      "12 μJ",
      "36 μJ"
    ],
    0,
    "Integrate q/C over charge to get Q²/(2C), or 36/8 μJ.",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    3
  ],
  [
    "electricity",
    "A capacitor discharges through resistance R. When does its current magnitude reach one tenth of its initial value?",
    [
      "RC ln(10)",
      "RC/10",
      "10RC",
      "RC ln(2)"
    ],
    0,
    "The current magnitude decays by exp(−t/RC).",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    4
  ],
  [
    "electricity",
    "An initially uncharged capacitor C is placed in series with resistor R and ideal battery V. What is its stored energy at t=RC ln(2)?",
    [
      "CV²/8",
      "CV²/4",
      "CV²/2",
      "CV²/16"
    ],
    0,
    "At that time capacitor voltage is V/2, and energy is C(V/2)²/2.",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    4
  ],
  [
    "electricity",
    "A wire is stretched to twice its length with uniform cross section, unchanged volume, and unchanged resistivity. If its initial resistance is R, what is the new resistance?",
    [
      "4R",
      "2R",
      "R/2",
      "R"
    ],
    0,
    "The length doubles and the area halves. Resistance is ρL/A.",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    4
  ],
  [
    "magnetism",
    "A long solid wire of radius R carries current I uniformly across its cross section. What magnetic field magnitude is found at r=R/2?",
    [
      "μ₀I/(4πR)",
      "μ₀I/(2πR)",
      "μ₀I/(πR)",
      "μ₀I/(8πR)"
    ],
    0,
    "The enclosed current is I/4 and the Ampèrian path circumference is πR.",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    5
  ],
  [
    "magnetism",
    "A straight wire on the x-axis carries current in +x. A positive charge at (0,y,0), y>0, moves in +x. Which way is the magnetic force?",
    [
      "−y",
      "+y",
      "+z",
      "−z"
    ],
    0,
    "At that point B points in +z. The vector product of +x and +z points in −y.",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    5
  ],
  [
    "magnetism",
    "A current loop of area A carries current I in field B. Its magnetic moment makes 60° with the field. What is its potential energy with zero at 90°?",
    [
      "−IAB/2",
      "IAB/2",
      "−√3 IAB/2",
      "0"
    ],
    0,
    "Use U=−μB cos θ with μ=IA.",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    5
  ],
  [
    "magnetism",
    "The flux through a loop is Φ(t)=6t−2t² Wb. When does induced emf first vanish for nonnegative t?",
    [
      "1.5 s",
      "0 s",
      "2 s",
      "3 s"
    ],
    0,
    "By Faraday’s law the emf vanishes when dΦ/dt=6−4t=0.",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    6
  ],
  [
    "magnetism",
    "A conducting bar of length ℓ moves along conducting rails at speed at, perpendicular to the uniform field B and to its length. The field is perpendicular to the rail plane. With circuit resistance R and negligible self-inductance, what energy is dissipated from 0 to T?",
    [
      "B²ℓ²a²T³/(3R)",
      "B²ℓ²a²T²/(2R)",
      "BℓaT²/(2R)",
      "B²ℓ²a²T³/R"
    ],
    0,
    "Emf is Bℓat. Integrate emf squared divided by R over time.",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    6
  ],
  [
    "magnetism",
    "A loop of area A rotates in a uniform field B so its normal makes angle ωt with the field. What is the maximum emf magnitude?",
    [
      "BAω",
      "BA/ω",
      "BAω²",
      "BA"
    ],
    0,
    "The flux is BA cos(ωt); the magnitude of its derivative peaks at BAω.",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    6
  ]
];
