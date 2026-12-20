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
  ]
];
