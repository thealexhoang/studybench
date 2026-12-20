export const bank = [
  [
    "limits",
    "What is \\(\\lim_{x\\to4}\\frac{x^2-16}{x-4}\\)?",
    [
      "\\(0\\)",
      "\\(4\\)",
      "\\(8\\)",
      "Undefined"
    ],
    2,
    "For \\(x\\ne4\\), the quotient is \\(x+4\\). Its limit is \\(8\\)."
  ],
  [
    "limits",
    "For \\(x<2\\), \\(f(x)=3x-1\\); for \\(x\\ge2\\), \\(f(x)=x^2+k\\). Which \\(k\\) makes \\(f\\) continuous at \\(2\\)?",
    [
      "\\(1\\)",
      "\\(4\\)",
      "\\(5\\)",
      "\\(-1\\)"
    ],
    0,
    "The left-hand limit is \\(5\\). The right-hand value is \\(4+k\\), so \\(k=1\\)."
  ],
  [
    "derivatives",
    "At \\(x=1\\), what is the slope of the tangent to \\(y=x^2e^x\\)?",
    [
      "\\(e\\)",
      "\\(2e\\)",
      "\\(3\\)",
      "\\(3e\\)"
    ],
    3,
    "The product rule gives \\((2x+x^2)e^x\\). At \\(x=1\\) this is \\(3e\\)."
  ],
  [
    "derivatives",
    "A square’s side length increases at \\(0.5\\,\\mathrm{cm/s}\\). How fast does its area increase when its side is \\(6\\,\\mathrm{cm}\\)?",
    [
      "\\(3\\,\\mathrm{cm^2/s}\\)",
      "\\(6\\,\\mathrm{cm^2/s}\\)",
      "\\(12\\,\\mathrm{cm^2/s}\\)",
      "\\(18\\,\\mathrm{cm^2/s}\\)"
    ],
    1,
    "For \\(A=s^2\\), \\(\\frac{dA}{dt}=2s\\frac{ds}{dt}=2(6)(0.5)=6\\,\\mathrm{cm^2/s}\\)."
  ],
  [
    "integrals",
    "Water enters a tank at \\(4+2t\\) liters per minute, with \\(t\\) in minutes. How much enters from \\(t=0\\) to \\(t=3\\)?",
    [
      "\\(12\\,\\mathrm{L}\\)",
      "\\(15\\,\\mathrm{L}\\)",
      "\\(21\\,\\mathrm{L}\\)",
      "\\(30\\,\\mathrm{L}\\)"
    ],
    2,
    "Integrate the rate: \\([4t+t^2]_0^3\\) equals \\(12+9=21\\,\\mathrm L\\)."
  ],
  [
    "integrals",
    "Which function is an antiderivative of \\(\\frac{6x}{1+3x^2}\\)?",
    [
      "\\(\\ln(1+3x^2)\\)",
      "\\(6\\ln(1+3x^2)\\)",
      "\\(\\frac{1}{1+3x^2}\\)",
      "\\(3x^2\\ln(x)\\)"
    ],
    0,
    "The derivative of \\(\\ln(u)\\) is \\(\\frac{u'}{u}\\). Here \\(u=1+3x^2\\) and \\(u'=6x\\)."
  ],
  [
    "series",
    "What is the sum of the infinite series \\(12-4+\\frac43-\\frac49+\\cdots\\)?",
    [
      "\\(6\\)",
      "\\(8\\)",
      "\\(16\\)",
      "\\(9\\)"
    ],
    3,
    "The first term is \\(12\\) and the ratio is \\(-\\frac13\\). The sum is \\(\\frac{12}{1+\\frac13}=9\\)."
  ],
  [
    "series",
    "Which series, summed from \\(n=1\\) to \\(\\infty\\), converges absolutely?",
    [
      "\\(\\sum \\frac1n\\)",
      "\\(\\sum \\frac{(-1)^n}{n}\\)",
      "\\(\\sum \\frac{(-1)^n}{n^2}\\)",
      "\\(\\sum\\frac1{\\sqrt n}\\)"
    ],
    2,
    "All sums start at \\(n=1\\) and extend to infinity. Taking absolute values of \\(\\frac{(-1)^n}{n^2}\\) gives a convergent \\(p\\)-series with \\(p=2\\)."
  ],
  [
    "algebra",
    "Solve \\(\\sqrt{x+6}=x\\) for real \\(x\\).",
    [
      "\\(x=-2\\) only",
      "\\(x=3\\) only",
      "\\(x=-2\\) or \\(3\\)",
      "No real solution"
    ],
    1,
    "Squaring gives \\(-2\\) and \\(3\\). The original square root is nonnegative, so only \\(3\\) works."
  ],
  [
    "algebra",
    "A line through \\((-2,1)\\) and \\((4,10)\\) has which \\(y\\)-intercept?",
    [
      "\\(4\\)",
      "\\(-2\\)",
      "\\(\\frac32\\)",
      "\\(7\\)"
    ],
    0,
    "The slope is \\(\\frac96=\\frac32\\). At \\((-2,1)\\), \\(y=\\frac32x+b\\) gives \\(b=4\\)."
  ],
  [
    "functions",
    "A quantity triples every four hours. If its initial value is \\(50\\), which formula gives its value after \\(t\\) hours?",
    [
      "\\(50(4)^{t/3}\\)",
      "\\(50(3)^{4t}\\)",
      "\\(50+\\frac{3t}{4}\\)",
      "\\(50(3)^{t/4}\\)"
    ],
    3,
    "The exponent counts four-hour periods. At \\(t=4\\) the value is \\(150\\)."
  ],
  [
    "functions",
    "Let \\(f(x)=2x-5\\) and \\(g(x)=x^2+1\\). Find \\(f(g(-2))\\).",
    [
      "\\(-5\\)",
      "\\(-3\\)",
      "\\(5\\)",
      "\\(82\\)"
    ],
    2,
    "First \\(g(-2)=5\\), then \\(f(5)=10-5=5\\)."
  ],
  [
    "statistics",
    "A dataset has median \\(18\\) and interquartile range \\(7\\). If every value increases by \\(6\\), what are the new median and interquartile range?",
    [
      "\\(24\\) and \\(13\\)",
      "\\(24\\) and \\(7\\)",
      "\\(18\\) and \\(13\\)",
      "\\(18\\) and \\(7\\)"
    ],
    1,
    "Both quartiles shift up by \\(6\\) and their difference stays the same. The median becomes \\(24\\)."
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
    "A bag contains \\(3\\) blue and \\(2\\) green counters. Two are drawn without replacement. What is the probability both are green?",
    [
      "\\(\\frac4{25}\\)",
      "\\(\\frac25\\)",
      "\\(\\frac15\\)",
      "\\(\\frac1{10}\\)"
    ],
    3,
    "Multiply \\(\\frac25\\) by \\(\\frac14\\). The product is \\(\\frac1{10}\\)."
  ],
  [
    "algebra",
    "If \\(\\log_3(x-1)=2\\), what is \\(x\\)?",
    [
      "\\(7\\)",
      "\\(8\\)",
      "\\(10\\)",
      "\\(27\\)"
    ],
    2,
    "Rewrite as \\(x-1=3^2=9\\). Then \\(x=10\\)."
  ],
  [
    "probability",
    "If \\(A\\) and \\(B\\) are independent, \\(P(A)=0.4\\) and \\(P(B)=0.25\\), what is \\(P(A\\text{ or }B)\\), including the possibility both occur?",
    [
      "\\(0.55\\)",
      "\\(0.65\\)",
      "\\(0.10\\)",
      "\\(0.45\\)"
    ],
    0,
    "Independence gives \\(P(A\\text{ and }B)=0.10\\). Inclusion–exclusion gives \\(0.40+0.25-0.10=0.55\\)."
  ],
  [
    "mechanics",
    "A \\(4\\,\\mathrm{kg}\\) cart starts at rest. A constant net horizontal force of \\(6\\,\\mathrm N\\) acts for \\(2\\,\\mathrm s\\). What is its final speed?",
    [
      "\\(3\\,\\mathrm{m/s}\\)",
      "\\(1.5\\,\\mathrm{m/s}\\)",
      "\\(6\\,\\mathrm{m/s}\\)",
      "\\(12\\,\\mathrm{m/s}\\)"
    ],
    0,
    "Acceleration is \\(\\frac64=1.5\\,\\mathrm{m/s^2}\\). After \\(2\\,\\mathrm s\\), the speed is \\(3\\,\\mathrm{m/s}\\)."
  ],
  [
    "mechanics",
    "A \\(2\\,\\mathrm{kg}\\) puck at \\(6\\,\\mathrm{m/s}\\) sticks to a stationary \\(4\\,\\mathrm{kg}\\) puck. With no external horizontal impulse, what is their final speed?",
    [
      "\\(1\\,\\mathrm{m/s}\\)",
      "\\(2\\,\\mathrm{m/s}\\)",
      "\\(3\\,\\mathrm{m/s}\\)",
      "\\(6\\,\\mathrm{m/s}\\)"
    ],
    1,
    "Conserve momentum: \\(12\\,\\mathrm{kg\\cdot m/s}=(6\\,\\mathrm{kg})v\\). Thus \\(v=2\\,\\mathrm{m/s}\\)."
  ],
  [
    "rotation",
    "A \\(12\\,\\mathrm N\\) force acts at the end of a \\(0.50\\,\\mathrm m\\) wrench at a \\(30^\\circ\\) angle to the wrench. What is the torque magnitude about the other end?",
    [
      "\\(12\\,\\mathrm{N\\cdot m}\\)",
      "\\(6\\,\\mathrm{N\\cdot m}\\)",
      "\\(3\\,\\mathrm{N\\cdot m}\\)",
      "About \\(5.2\\,\\mathrm{N\\cdot m}\\)"
    ],
    2,
    "Torque magnitude is \\(rF\\sin\\theta=(0.50)(12)\\sin 30^\\circ=3\\,\\mathrm{N\\cdot m}\\)."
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
    "The ideal speed is \\(\\sqrt{2gh}\\), which increases with depth \\(h\\) below the surface."
  ],
  [
    "thermo",
    "A gas absorbs \\(160\\,\\mathrm J\\) of heat while doing \\(90\\,\\mathrm J\\) of work on its surroundings. How does its internal energy change?",
    [
      "Decreases by \\(70\\,\\mathrm J\\)",
      "Increases by \\(70\\,\\mathrm J\\)",
      "Increases by \\(250\\,\\mathrm J\\)",
      "Decreases by \\(250\\,\\mathrm J\\)"
    ],
    1,
    "Heat into the gas adds \\(160\\,\\mathrm J\\) and work done by the gas subtracts \\(90\\,\\mathrm J\\). Net change is \\(+70\\,\\mathrm J\\)."
  ],
  [
    "waves",
    "A wave on a string has frequency \\(8\\,\\mathrm{Hz}\\) and wavelength \\(0.25\\,\\mathrm m\\). What is its speed?",
    [
      "\\(0.03125\\,\\mathrm{m/s}\\)",
      "\\(0.5\\,\\mathrm{m/s}\\)",
      "\\(2\\,\\mathrm{m/s}\\)",
      "\\(32\\,\\mathrm{m/s}\\)"
    ],
    2,
    "Wave speed is frequency times wavelength: \\(8\\times0.25=2\\,\\mathrm{m/s}\\).",
    [
      "ap-physics-2",
      "natural-sciences"
    ]
  ],
  [
    "waves",
    "An open-open pipe of length \\(L\\) vibrates at its fundamental frequency, ignoring end correction. How long is the wavelength?",
    [
      "\\(\\frac L4\\)",
      "\\(\\frac L2\\)",
      "\\(L\\)",
      "\\(2L\\)"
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
    "An object is placed \\(30\\,\\mathrm{cm}\\) from a thin converging lens with focal length \\(10\\,\\mathrm{cm}\\). At what distance from the lens does the real image form?",
    [
      "\\(15\\,\\mathrm{cm}\\)",
      "\\(20\\,\\mathrm{cm}\\)",
      "\\(30\\,\\mathrm{cm}\\)",
      "\\(40\\,\\mathrm{cm}\\)"
    ],
    0,
    "The lens equation gives \\(\\frac1{d_i}=\\frac1{10}-\\frac1{30}=\\frac1{15}\\), so \\(d_i=15\\,\\mathrm{cm}\\)."
  ],
  [
    "electricity",
    "A \\(3\\,\\Omega\\) and a \\(6\\,\\Omega\\) resistor are connected in parallel across a \\(12\\,\\mathrm V\\) ideal source. What is the total current from the source?",
    [
      "\\(2\\,\\mathrm A\\)",
      "\\(6\\,\\mathrm A\\)",
      "\\(4\\,\\mathrm A\\)",
      "\\(1.33\\,\\mathrm A\\)"
    ],
    1,
    "The two branches draw \\(4\\,\\mathrm A\\) and \\(2\\,\\mathrm A\\). The total is \\(6\\,\\mathrm A\\)."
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
    "For fixed charges, Coulomb force is proportional to \\(\\frac1{r^2}\\)."
  ],
  [
    "magnetism",
    "A proton travels parallel to a uniform magnetic field. What is the magnitude of the magnetic force?",
    [
      "\\(\\frac{qvB}{2}\\)",
      "\\(qvB\\)",
      "\\(2qvB\\)",
      "Zero"
    ],
    3,
    "Magnetic force is \\(\\lvert q\\rvert vB\\sin\\theta\\). Here \\(\\theta=0^\\circ\\)."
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
    "Increasing \\(B\\) changes the magnetic flux through the loop."
  ],
  [
    "modern",
    "Two photons have wavelengths \\(400\\,\\mathrm{nm}\\) and \\(800\\,\\mathrm{nm}\\) in vacuum. What is the ratio \\(\\frac{E_{400}}{E_{800}}\\)?",
    [
      "\\(\\frac12\\)",
      "\\(2\\)",
      "\\(1\\)",
      "\\(4\\)"
    ],
    1,
    "Photon energy is \\(\\frac{hc}{\\lambda}\\). Halving wavelength doubles energy."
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
    "A membrane permeable to water but not sucrose separates solutions of \\(0.1\\,\\mathrm M\\) and \\(0.4\\,\\mathrm M\\) sucrose at equal initial pressure. Which way does water initially move on net?",
    [
      "From \\(0.4\\,\\mathrm M\\) to \\(0.1\\,\\mathrm M\\)",
      "No net movement",
      "Only sucrose crosses",
      "From \\(0.1\\,\\mathrm M\\) to \\(0.4\\,\\mathrm M\\)"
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
    "Which process directly produces the \\(\\mathrm{O_2}\\) released during photosynthesis?",
    [
      "Reduction of \\(\\mathrm{CO_2}\\) in the Calvin cycle",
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
    "A pea plant with genotype \\(\\mathrm{Aa}\\) is crossed with an \\(\\mathrm{aa}\\) plant. Assuming complete dominance and Mendelian segregation, what fraction show the recessive phenotype?",
    [
      "\\(0\\)",
      "\\(\\frac14\\)",
      "\\(\\frac34\\)",
      "\\(\\frac12\\)"
    ],
    3,
    "The \\(\\mathrm{Aa}\\) parent passes \\(\\mathrm a\\) half the time; the \\(\\mathrm{aa}\\) parent always passes \\(\\mathrm a\\). Half are \\(\\mathrm{aa}\\)."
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
    "What RNA sequence is transcribed from the short DNA template segment \\(3^{\\prime}\\text{-TAC GGA-}5^{\\prime}\\)?",
    [
      "\\(5^{\\prime}\\text{-TAC GGA-}3^{\\prime}\\)",
      "\\(5^{\\prime}\\text{-AUG CCU-}3^{\\prime}\\)",
      "\\(5^{\\prime}\\text{-ATG CCT-}3^{\\prime}\\)",
      "\\(5^{\\prime}\\text{-UAC GGA-}3^{\\prime}\\)"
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
    "In Hardy–Weinberg equilibrium, the frequency of a recessive allele is \\(0.20\\). What fraction are heterozygous?",
    [
      "\\(0.04\\)",
      "\\(0.20\\)",
      "\\(0.64\\)",
      "\\(0.32\\)"
    ],
    3,
    "With \\(q=0.20\\) and \\(p=0.80\\), \\(2pq=0.32\\)."
  ],
  [
    "ecology",
    "In \\(\\frac{dN}{dt}=rN(1-\\frac NK)\\), where \\(r>0\\), at what population size is absolute growth rate greatest?",
    [
      "\\(\\frac K2\\)",
      "\\(K\\)",
      "\\(\\frac K4\\)",
      "\\(0\\)"
    ],
    0,
    "The growth expression is a downward-opening quadratic with zeros at \\(0\\) and \\(K\\). Its maximum is halfway between."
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
    "An ideal mass–spring oscillator has mass \\(m\\) and spring constant \\(k\\). What happens to its period if its mass is multiplied by four?",
    [
      "Halves",
      "Stays fixed",
      "Doubles",
      "Quadruples"
    ],
    2,
    "\\(T=2\\pi\\sqrt{\\frac mk}\\), so multiplying the mass by four multiplies the period by two.",
    [
      "ap-physics-1",
      "ap-physics-c-mechanics",
      "natural-sciences"
    ]
  ],
  [
    "waves",
    "A pendulum of length \\(L\\) swings through a small angle. If \\(L\\) is increased to \\(9L\\) with gravity unchanged, how does its period change?",
    [
      "Increases by a factor of \\(3\\)",
      "Increases by a factor of \\(9\\)",
      "Decreases by a factor of \\(3\\)",
      "Does not change"
    ],
    0,
    "In the small-angle model \\(T=2\\pi\\sqrt{\\frac Lg}\\), so the new period is \\(\\sqrt9\\) times the old period.",
    [
      "ap-physics-1",
      "ap-physics-c-mechanics",
      "natural-sciences"
    ]
  ],
  [
    "mechanics",
    "A particle’s velocity is \\(v(t)=2t^2-3t\\) in \\(\\mathrm{m/s}\\). What is its displacement from \\(t=0\\) to \\(t=3\\,\\mathrm s\\)?",
    [
      "\\(4.5\\,\\mathrm m\\)",
      "\\(18\\,\\mathrm m\\)",
      "\\(9\\,\\mathrm m\\)",
      "\\(-4.5\\,\\mathrm m\\)"
    ],
    0,
    "Integrate velocity: \\([\\frac23t^3-\\frac32t^2]_0^3\\) gives \\(18-13.5=4.5\\,\\mathrm m\\).",
    [
      "ap-physics-c-mechanics"
    ]
  ],
  [
    "rotation",
    "A uniform slender rod of length \\(L\\) and mass \\(M\\) is attached to a frictionless axle at one end, perpendicular to the rod. What is its moment of inertia?",
    [
      "\\(ML^2\\)",
      "\\(\\frac{ML^2}{2}\\)",
      "\\(\\frac{ML^2}{3}\\)",
      "\\(\\frac{ML^2}{12}\\)"
    ],
    2,
    "With \\(dm=\\frac ML\\,dx\\), the integral of \\(x^2\\,dm\\) from \\(0\\) to \\(L\\) is \\(\\frac{ML^2}{3}\\).",
    [
      "ap-physics-c-mechanics"
    ]
  ],
  [
    "electricity",
    "Inside an infinite nonconducting solid cylinder of uniform charge density \\(\\rho\\), how does the magnitude of the electric field depend on distance \\(r\\) from the axis?",
    [
      "It is constant",
      "It is proportional to \\(r\\)",
      "It is proportional to \\(\\frac1r\\)",
      "It is proportional to \\(\\frac1{r^2}\\)"
    ],
    1,
    "For a coaxial Gaussian cylinder, enclosed charge scales as \\(r^2\\) and side area as \\(r\\). Gauss’s law gives \\(E=\\frac{\\rho r}{2\\varepsilon_0}\\).",
    [
      "ap-physics-c-electricity-and-magnetism"
    ]
  ],
  [
    "magnetism",
    "Magnetic flux through one loop follows \\(\\Phi(t)=0.8t^2\\,\\mathrm{Wb}\\) with \\(t\\) in seconds. What is the induced emf magnitude at \\(t=3\\,\\mathrm s\\)?",
    [
      "\\(2.4\\,\\mathrm V\\)",
      "\\(7.2\\,\\mathrm V\\)",
      "\\(1.6\\,\\mathrm V\\)",
      "\\(4.8\\,\\mathrm V\\)"
    ],
    3,
    "Faraday’s law gives \\(\\left\\lvert\\frac{d\\Phi}{dt}\\right\\rvert=1.6t=4.8\\,\\mathrm V\\) at \\(t=3\\,\\mathrm s\\).",
    [
      "ap-physics-c-electricity-and-magnetism"
    ]
  ],
  [
    "functions",
    "The function \\(h(x)=4\\sin(3x)+2\\) models a periodic displacement, with \\(x\\) in radians. What is its period?",
    [
      "\\(\\frac{2\\pi}{3}\\)",
      "\\(2\\pi\\)",
      "\\(3\\pi\\)",
      "\\(\\frac{\\pi}{3}\\)"
    ],
    0,
    "The sine argument changes by \\(2\\pi\\) when \\(x\\) increases by \\(\\frac{2\\pi}{3}\\)."
  ],
  [
    "functions",
    "For \\(r(x)=\\frac{2x^2+1}{x^2-4}\\), what is its horizontal asymptote?",
    [
      "\\(y=0\\)",
      "\\(y=1\\)",
      "\\(y=2\\)",
      "There is none"
    ],
    2,
    "The numerator and denominator have equal degree. Their leading coefficient ratio is \\(2\\)."
  ],
  [
    "statistics",
    "A two-sided \\(95\\%\\) confidence interval for a population proportion is \\((0.42,0.48)\\). What would the corresponding two-sided \\(5\\%\\) test conclude about \\(H_0:p=0.50\\)?",
    [
      "Reject \\(H_0\\)",
      "Fail to reject \\(H_0\\)",
      "Accept \\(H_0\\) as true",
      "Insufficient information even with corresponding methods"
    ],
    0,
    "With matching confidence interval and test methods, a null value outside the interval is rejected."
  ],
  [
    "statistics",
    "A regression predicts \\(\\text{score}=61+4.5\\times\\text{hours}\\). An observed score is \\(79\\) at \\(3\\) hours. What is the residual?",
    [
      "\\(-4.5\\)",
      "\\(4.5\\)",
      "\\(74.5\\)",
      "\\(13.5\\)"
    ],
    1,
    "Predicted score is \\(74.5\\). Residual is observed minus predicted, \\(79-74.5=4.5\\)."
  ],
  [
    "cell",
    "A diploid plant cell contains eight chromosomes in \\(\\mathrm{G}_1\\). Immediately after S phase, before chromosome separation, how many chromatids does it have?",
    [
      "\\(4\\)",
      "\\(8\\)",
      "\\(16\\)",
      "\\(32\\)"
    ],
    2,
    "Each of the eight chromosomes now contains two sister chromatids, for \\(16\\) total."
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
    "In a bench simulation, identical samples yield \\(3\\), \\(6\\) and \\(10\\) oxygen units at low, medium and high light intensity. One run is available per level. Which conclusion is supported?",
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
    "If \\(y'=2xy\\) and \\(y(0)=3\\), which function solves the initial-value problem?",
    [
      "\\(3e^{2x}\\)",
      "\\(3+x^2\\)",
      "\\(3e^{x^2}\\)",
      "\\(e^{3x^2}\\)"
    ],
    2,
    "Separation gives \\(\\ln\\lvert y\\rvert=x^2+C\\). The positive initial value gives \\(y=3e^{x^2}\\)."
  ],
  [
    "series",
    "What is the coefficient of \\(x^3\\) in the Maclaurin series for \\(e^{2x}\\)?",
    [
      "\\(\\frac23\\)",
      "\\(\\frac43\\)",
      "\\(8\\)",
      "\\(\\frac16\\)"
    ],
    1,
    "The \\(x^3\\) term is \\(\\frac{(2x)^3}{3!}=\\frac86x^3\\)."
  ],
  [
    "thermo",
    "An ideal gas is heated at constant volume. Which statement about the work it does on its surroundings is correct?",
    [
      "It is zero",
      "It is positive",
      "It is negative",
      "It equals \\(P\\) times its full volume"
    ],
    0,
    "Pressure–volume work is \\(\\int P\\,dV\\). The volume does not change."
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
    "What is \\(\\lim_{x\\to 2}\\frac{x^3-8}{x-2}\\)?",
    [
      "\\(4\\)",
      "\\(6\\)",
      "\\(8\\)",
      "\\(12\\)"
    ],
    3,
    "Factor \\(x^3-8=(x-2)(x^2+2x+4)\\), then evaluate the remaining polynomial at \\(2\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    1
  ],
  [
    "limits",
    "Let \\(f(x)=2x+a\\) for \\(x<3\\) and \\(f(x)=x^2-a\\) for \\(x\\ge3\\). For which \\(a\\) is \\(f\\) continuous at \\(x=3\\)?",
    [
      "\\(\\frac32\\)",
      "\\(-\\frac32\\)",
      "\\(3\\)",
      "\\(-3\\)"
    ],
    0,
    "The two expressions agree at \\(3\\) if \\(6+a=9-a\\), so \\(a=\\frac32\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    1
  ],
  [
    "limits",
    "What is \\(\\lim_{x\\to0}x^2\\sin\\left(\\frac1x\\right)\\)?",
    [
      "\\(-1\\)",
      "\\(0\\)",
      "\\(1\\)",
      "Does not exist"
    ],
    1,
    "The expression lies between \\(-x^2\\) and \\(x^2\\). Both bounds approach zero.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    1
  ],
  [
    "limits",
    "What is \\(\\lim_{x\\to-\\infty}\\frac{\\sqrt{4x^2+1}}{x}\\)?",
    [
      "\\(-\\infty\\)",
      "\\(2\\)",
      "\\(-2\\)",
      "\\(0\\)"
    ],
    2,
    "Factor \\(\\lvert x\\rvert\\) out of the root. For negative \\(x\\), \\(\\frac{\\lvert x\\rvert}{x}=-1\\); the remaining root approaches \\(2\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    1
  ],
  [
    "limits",
    "A continuous function on \\([0,4]\\) satisfies \\(f(0)=-2\\), \\(f(2)=3\\), and \\(f(4)=-1\\). What is guaranteed?",
    [
      "Exactly two zeros in \\((0,4)\\)",
      "At least one zero in \\((0,2)\\) and one in \\((2,4)\\)",
      "A zero at \\(x=1\\)",
      "A zero where the derivative is zero"
    ],
    1,
    "The Intermediate Value Theorem applies separately on \\([0,2]\\) and \\([2,4]\\). It does not fix the number of zeros.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    1
  ],
  [
    "derivatives",
    "For a differentiable function \\(f\\), what is \\(\\lim_{h\\to0}\\frac{f(3+2h)-f(3)}{h}\\)?",
    [
      "\\(f'(3)\\)",
      "\\(f'(6)\\)",
      "\\(2f'(3)\\)",
      "\\(\\frac{f'(3)}2\\)"
    ],
    2,
    "Set \\(k=2h\\). Then \\(\\frac1h=\\frac2k\\), so this is twice the derivative limit at \\(3\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    2
  ],
  [
    "derivatives",
    "If \\(f(x)=(x^2+1)\\sin x\\), what is \\(f'(\\frac{\\pi}{2})\\)?",
    [
      "\\(0\\)",
      "\\(1\\)",
      "\\(\\frac{\\pi}{2}\\)",
      "\\(\\pi\\)"
    ],
    3,
    "The product gives \\(2x\\sin x+(x^2+1)\\cos x\\). At \\(\\frac{\\pi}{2}\\) the second term vanishes.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    2
  ],
  [
    "derivatives",
    "If \\(f(x)=\\frac{2x+1}{x-2}\\), what is \\(f'(3)\\)?",
    [
      "\\(-5\\)",
      "\\(5\\)",
      "\\(-7\\)",
      "\\(2\\)"
    ],
    0,
    "The quotient rule yields \\(-\\frac5{(x-2)^2}\\), which equals \\(-5\\) at \\(x=3\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    2
  ],
  [
    "derivatives",
    "Let \\(f(x)=\\lvert x^2-4\\rvert\\). At which points does \\(f\\) fail to be differentiable?",
    [
      "\\(0\\) only",
      "\\(-2\\) only",
      "\\(-2\\) and \\(2\\) only",
      "\\(-2\\), \\(0\\), and \\(2\\)"
    ],
    2,
    "At \\(\\pm2\\) the sign changes and the one-sided derivatives disagree. Elsewhere \\(f\\) agrees locally with a polynomial.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    2
  ],
  [
    "derivatives",
    "If \\(f(x)=x^{-2}+3e^x\\), what is \\(f'(1)\\)?",
    [
      "\\(-2+3e\\)",
      "\\(2+3e\\)",
      "\\(-2+3\\)",
      "\\(-1+3e\\)"
    ],
    0,
    "The derivative is \\(-2x^{-3}+3e^x\\). Substituting \\(x=1\\) gives \\(-2+3e\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    2
  ],
  [
    "derivatives",
    "If \\(g(x)=\\exp(\\sin x)\\), what is \\(g'(\\frac{\\pi}{3})\\)?",
    [
      "\\(\\exp(\\frac{\\sqrt3}{2})\\)",
      "\\(\\frac{\\sqrt3}{2}\\exp(\\frac12)\\)",
      "\\(\\frac12\\exp(\\frac{\\sqrt3}{2})\\)",
      "\\(\\frac12\\exp(\\frac12)\\)"
    ],
    2,
    "The chain rule gives \\(\\exp(\\sin x)\\cos x\\). At \\(\\frac{\\pi}{3}\\), \\(\\sin x=\\frac{\\sqrt3}{2}\\) and \\(\\cos x=\\frac12\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    3
  ],
  [
    "derivatives",
    "On the curve \\(x^2+xy+y^2=7\\), what is \\(\\frac{dy}{dx}\\) at \\((1,2)\\)?",
    [
      "\\(-\\frac54\\)",
      "\\(-\\frac45\\)",
      "\\(\\frac45\\)",
      "\\(-2\\)"
    ],
    1,
    "Implicit differentiation gives \\((x+2y)y'=-(2x+y)\\). At \\((1,2)\\) this yields \\(-\\frac45\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    3
  ],
  [
    "derivatives",
    "A differentiable one-to-one function \\(f\\) satisfies \\(f(2)=5\\) and \\(f'(2)=4\\). What is \\((f^{-1})'(5)\\)?",
    [
      "\\(\\frac15\\)",
      "\\(\\frac12\\)",
      "\\(4\\)",
      "\\(\\frac14\\)"
    ],
    3,
    "The inverse derivative at \\(5\\) is the reciprocal of \\(f'\\) at \\(f^{-1}(5)=2\\), or \\(\\frac14\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    3
  ],
  [
    "derivatives",
    "What is the derivative of \\(\\arctan(3x^2)\\) at \\(x=1\\)?",
    [
      "\\(\\frac35\\)",
      "\\(\\frac1{10}\\)",
      "\\(\\frac65\\)",
      "\\(\\frac3{10}\\)"
    ],
    0,
    "The derivative is \\(\\frac{6x}{1+9x^4}\\), and its value at \\(x=1\\) is \\(\\frac6{10}\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    3
  ],
  [
    "derivatives",
    "If \\(h(x)=[f(x)]^3\\), \\(f(1)=2\\), \\(f'(1)=-1\\), and \\(f''(1)=3\\), what is \\(h''(1)\\)?",
    [
      "\\(24\\)",
      "\\(36\\)",
      "\\(48\\)",
      "\\(-24\\)"
    ],
    2,
    "Differentiate \\(h'=3f^2f'\\) to get \\(h''=6f(f')^2+3f^2f''\\). Substituting gives \\(12+36=48\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    3
  ],
  [
    "derivatives",
    "A particle has position \\(s(t)=t^3-4t^2+2t\\) meters. What is its speed at \\(t=2\\) seconds?",
    [
      "\\(-2\\,\\mathrm{m/s}\\)",
      "\\(0\\,\\mathrm{m/s}\\)",
      "\\(2\\,\\mathrm{m/s}\\)",
      "\\(6\\,\\mathrm{m/s}\\)"
    ],
    2,
    "Velocity is \\(3t^2-8t+2\\), which is \\(-2\\) at \\(t=2\\). Speed is its magnitude, \\(2\\,\\mathrm{m/s}\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    4
  ],
  [
    "derivatives",
    "A sphere’s radius increases at \\(0.2\\,\\mathrm{cm/s}\\). At radius \\(5\\,\\mathrm{cm}\\), how fast is its volume increasing?",
    [
      "\\(5\\pi\\,\\mathrm{cm^3/s}\\)",
      "\\(10\\pi\\,\\mathrm{cm^3/s}\\)",
      "\\(20\\pi\\,\\mathrm{cm^3/s}\\)",
      "\\(100\\pi\\,\\mathrm{cm^3/s}\\)"
    ],
    2,
    "From \\(V=\\frac43\\pi r^3\\), \\(\\frac{dV}{dt}=4\\pi r^2\\frac{dr}{dt}=4\\pi(25)(0.2)=20\\pi\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    4
  ],
  [
    "derivatives",
    "Using the linearization of \\(\\sqrt{x}\\) at \\(x=25\\), estimate \\(\\sqrt{26}\\).",
    [
      "\\(5.01\\)",
      "\\(5.1\\)",
      "\\(5.2\\)",
      "\\(5.5\\)"
    ],
    1,
    "The slope at \\(25\\) is \\(\\frac1{10}\\). The linear estimate is \\(5+\\frac1{10}(26-25)=5.1\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    4
  ],
  [
    "derivatives",
    "Water volume \\(V(t)\\) is measured in liters, with \\(t\\) in minutes. If \\(V'(8)=-0.6\\), what follows?",
    [
      "Exactly \\(0.6\\) liter remained at minute \\(8\\)",
      "Exactly \\(0.6\\) liter drained in the eighth minute",
      "The average loss over eight minutes was \\(0.6\\) liter per minute",
      "At minute \\(8\\), volume was decreasing at \\(0.6\\) liter per minute"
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
    "What is \\(\\lim_{x\\to0}\\frac{\\exp(2x)-1-2x}{x^2}\\)?",
    [
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(4\\)"
    ],
    2,
    "The limit is of \\(\\frac00\\) form at first and after one derivative. Applying L’Hôpital twice gives \\(\\frac{4\\exp(2x)}{2}\\to 2\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    4
  ],
  [
    "derivatives",
    "For which \\(x\\) does \\(f(x)=x^3-6x^2+9x\\) have a local maximum?",
    [
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)"
    ],
    1,
    "\\(f'(x)=3(x-1)(x-3)\\). Its sign changes from positive to negative at \\(x=1\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    5
  ],
  [
    "derivatives",
    "Which \\(x\\) satisfies the Mean Value Theorem conclusion for \\(f(x)=\\sqrt{x}\\) on \\([1,9]\\)?",
    [
      "\\(2\\)",
      "\\(3\\)",
      "\\(4\\)",
      "\\(5\\)"
    ],
    2,
    "The secant slope is \\(\\frac14\\). Solving \\(f'(x)=\\frac{1}{2\\sqrt{x}}=\\frac14\\) gives \\(x=4\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    5
  ],
  [
    "derivatives",
    "Let \\(f''(x)=(x-1)^2(x+2)\\) on the real line. Where does \\(f\\) have an inflection point?",
    [
      "\\(-2\\) only",
      "\\(1\\) only",
      "\\(-2\\) and \\(1\\)",
      "Neither \\(-2\\) nor \\(1\\)"
    ],
    0,
    "The square factor does not change sign at \\(1\\). The factor \\(x+2\\) changes sign at \\(-2\\), changing concavity there.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    5
  ],
  [
    "derivatives",
    "A rectangle has lower corners on the \\(x\\)-axis and upper corners on \\(y=12-x^2\\), symmetric about the \\(y\\)-axis. What is its maximum area?",
    [
      "\\(24\\)",
      "\\(28\\)",
      "\\(36\\)",
      "\\(32\\)"
    ],
    3,
    "For half-width \\(a\\), area is \\(2a(12-a^2)\\). On the allowed interval, its derivative changes from positive to negative at \\(a=2\\), yielding area \\(32\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    5
  ],
  [
    "derivatives",
    "A differentiable function satisfies \\(f(2)=5\\), \\(f(3)=7\\), and \\(1\\le f'(x)\\le 3\\) on \\([2,4]\\). Which value cannot equal \\(f(4)\\)?",
    [
      "\\(8\\)",
      "\\(9\\)",
      "\\(10\\)",
      "\\(11\\)"
    ],
    3,
    "The Mean Value Theorem on \\([3,4]\\) gives \\(1\\le f(4)-7\\le 3\\). Thus \\(f(4)\\) lies in \\([8,10]\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    5
  ],
  [
    "integrals",
    "For \\(F(x)=\\int_1^{x^2}\\cos(t^2)\\,dt\\), what is \\(F'(x)\\)?",
    [
      "\\(\\cos(x^4)\\)",
      "\\(2x\\cos(x^4)\\)",
      "\\(2x\\cos(x^2)\\)",
      "\\(-4x^3\\sin(x^4)\\)"
    ],
    1,
    "The Fundamental Theorem evaluates \\(\\cos(t^2)\\) at \\(t=x^2\\), and the chain rule supplies the factor \\(2x\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    6
  ],
  [
    "integrals",
    "At \\(x=0,1,3\\), the corresponding \\(f(x)\\) values are \\(2,4,5\\). What is the trapezoidal approximation to \\(\\int_0^3 f(x)\\,dx\\) using those two intervals?",
    [
      "\\(7.5\\)",
      "\\(10.5\\)",
      "\\(12\\)",
      "\\(13.5\\)"
    ],
    2,
    "The widths are \\(1\\) and \\(2\\). Add \\(\\frac{(1)(2+4)}2\\) and \\(\\frac{(2)(4+5)}2\\) to get \\(12\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    6
  ],
  [
    "integrals",
    "What is \\(\\int_0^2 x\\sqrt{1+x^2}\\,dx\\)?",
    [
      "\\(\\frac{5\\sqrt5-1}3\\)",
      "\\(\\frac{5\\sqrt5-1}2\\)",
      "\\(\\frac{\\sqrt5-1}3\\)",
      "\\(\\frac{5\\sqrt5+1}3\\)"
    ],
    0,
    "Set \\(u=1+x^2\\), so \\(x\\,dx=\\frac12\\,du\\) and the limits become \\(1\\) and \\(5\\). Evaluate \\(\\frac{u^{3/2}}3\\) at those limits.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    6
  ],
  [
    "integrals",
    "The integral of \\(f\\) from \\(0\\) to \\(2\\) is \\(-3\\), and its integral from \\(0\\) to \\(5\\) is \\(4\\). What is the integral of \\(2f(x)-1\\) from \\(2\\) to \\(5\\)?",
    [
      "\\(5\\)",
      "\\(8\\)",
      "\\(14\\)",
      "\\(11\\)"
    ],
    3,
    "The integral of \\(f\\) from \\(2\\) to \\(5\\) is \\(4-(-3)=7\\). Area from the constant term is \\(-3\\). Together they give \\(2(7)-3=11\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    6
  ],
  [
    "integrals",
    "A pump fills a tank at \\(8+2t\\) liters per hour while a leak drains \\(3t\\) liters per hour. It starts with \\(10\\) liters. How much does it hold after \\(4\\) hours?",
    [
      "\\(24\\,\\mathrm L\\)",
      "\\(34\\,\\mathrm L\\)",
      "\\(42\\,\\mathrm L\\)",
      "\\(58\\,\\mathrm L\\)"
    ],
    1,
    "Integrating the net rate \\(8-t\\) from \\(0\\) to \\(4\\) gives \\(24\\,\\mathrm L\\). Adding the initial \\(10\\,\\mathrm L\\) yields \\(34\\,\\mathrm L\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    6
  ],
  [
    "derivatives",
    "A solution curve satisfies \\(\\frac{dy}{dx}=x(2-y)\\). What is its tangent slope at \\((-2,3)\\)?",
    [
      "\\(-6\\)",
      "\\(-2\\)",
      "\\(2\\)",
      "\\(6\\)"
    ],
    2,
    "Substitute the point: \\((-2)(2-3)=2\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    7
  ],
  [
    "integrals",
    "Which function solves \\(y'=3x^2y\\) and satisfies \\(y(0)=2\\)?",
    [
      "\\(2\\exp(x^3)\\)",
      "\\(2\\exp(3x^2)\\)",
      "\\(\\exp(2x^3)\\)",
      "\\(x^3+2\\)"
    ],
    0,
    "Separate variables: \\(\\ln\\lvert y\\rvert=x^3+C\\). The initial value selects \\(y=2\\exp(x^3)\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    7
  ],
  [
    "integrals",
    "For the solution of \\(\\frac{dy}{dx}=\\frac{3x^2}{2y}\\) with \\(y(1)=2\\), what is \\(y(2)\\)?",
    [
      "\\(\\sqrt8\\)",
      "\\(8\\)",
      "\\(11\\)",
      "\\(\\sqrt{11}\\)"
    ],
    3,
    "Integrate \\(2y\\,dy=3x^2\\,dx\\) to get \\(y^2=x^3+C\\). Substituting \\(x=1\\) gives \\(C=3\\); take the positive root.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    7
  ],
  [
    "derivatives",
    "A solution satisfies \\(y'=5-2y\\) and \\(y(0)=4\\). How does it behave at \\(t=0\\)?",
    [
      "Increasing and concave down",
      "Decreasing and concave up",
      "Increasing and concave up",
      "Decreasing and concave down"
    ],
    1,
    "At \\(t=0\\), \\(y'=5-8=-3\\). Then \\(y''=-2y'=6\\), so it is decreasing and concave up.",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    7
  ],
  [
    "derivatives",
    "A dye’s amount decreases at a rate proportional to the amount present. It starts at \\(80\\,\\mathrm g\\) and is \\(40\\,\\mathrm g\\) after \\(6\\) minutes. How much remains after \\(15\\) minutes?",
    [
      "\\(10\\,\\mathrm g\\)",
      "\\(20\\,\\mathrm g\\)",
      "\\(10\\sqrt2\\,\\mathrm g\\)",
      "\\(\\frac{80}3\\,\\mathrm g\\)"
    ],
    2,
    "The half-life is six minutes. After \\(15\\) minutes, the amount is \\(80\\left(\\frac12\\right)^{15/6}=10\\sqrt2\\,\\mathrm g\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    7
  ],
  [
    "integrals",
    "Find the area enclosed by \\(y=x^2\\) and \\(y=2x\\).",
    [
      "\\(\\frac43\\)",
      "\\(\\frac23\\)",
      "\\(\\frac83\\)",
      "\\(4\\)"
    ],
    0,
    "The curves meet at \\(0\\) and \\(2\\). Integrate upper minus lower, \\(2x-x^2\\), over that interval to get \\(\\frac43\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    8
  ],
  [
    "integrals",
    "A particle moves along a line with velocity \\(v(t)=t-2\\) for \\(0\\le t\\le5\\). What is the total distance traveled?",
    [
      "\\(\\frac52\\)",
      "\\(\\frac92\\)",
      "\\(\\frac{25}2\\)",
      "\\(\\frac{13}2\\)"
    ],
    3,
    "Integrate \\(\\lvert t-2\\rvert\\), which gives two triangular areas, \\(2\\) and \\(\\frac92\\). The total is \\(\\frac{13}2\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    8
  ],
  [
    "integrals",
    "The region bounded by \\(y=\\sqrt{x}\\), \\(y=0\\), and \\(x=4\\) is revolved about the \\(x\\)-axis. What is its volume?",
    [
      "\\(4\\pi\\)",
      "\\(8\\pi\\)",
      "\\(16\\pi\\)",
      "\\(\\frac{32\\pi}3\\)"
    ],
    1,
    "Disks have radius \\(\\sqrt{x}\\) and area \\(\\pi x\\). The integral of \\(\\pi x\\) from \\(0\\) to \\(4\\) gives \\(8\\pi\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    8
  ],
  [
    "integrals",
    "A solid has base \\(0\\le x\\le2\\) and \\(0\\le y\\le2-x\\). Cross sections perpendicular to the \\(x\\)-axis are squares with sides spanning the base. What is the volume?",
    [
      "\\(2\\)",
      "\\(\\frac43\\)",
      "\\(\\frac83\\)",
      "\\(4\\)"
    ],
    2,
    "Each square has side \\(2-x\\). Integrate \\((2-x)^2\\) from \\(0\\) to \\(2\\) to get \\(\\frac83\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    8
  ],
  [
    "integrals",
    "Find the average value of \\(f(x)=3x^2\\) on \\([1,3]\\).",
    [
      "\\(13\\)",
      "\\(9\\)",
      "\\(26\\)",
      "\\(27\\)"
    ],
    0,
    "The integral is \\([x^3]_1^3=26\\). Divide by the interval length, \\(2\\), to get \\(13\\).",
    [
      "ap-calculus-ab",
      "ap-calculus-bc"
    ],
    8
  ],
  [
    "parametric",
    "A curve has \\(x=t^2+1\\) and \\(y=t^3-t\\). What is \\(\\frac{dy}{dx}\\) at \\(t=2\\)?",
    [
      "\\(\\frac{11}4\\)",
      "\\(\\frac4{11}\\)",
      "\\(\\frac{11}2\\)",
      "\\(\\frac34\\)"
    ],
    0,
    "Divide \\(\\frac{dy}{dt}=3t^2-1\\) by \\(\\frac{dx}{dt}=2t\\), which evaluate to \\(11\\) and \\(4\\).",
    [
      "ap-calculus-bc"
    ],
    9
  ],
  [
    "parametric",
    "For \\(x=t^2\\) and \\(y=t^3\\), what is \\(\\frac{d^2y}{dx^2}\\) at \\(t=2\\)?",
    [
      "\\(\\frac38\\)",
      "\\(\\frac34\\)",
      "\\(\\frac32\\)",
      "\\(3\\)"
    ],
    0,
    "First \\(\\frac{dy}{dx}=\\frac{3t}2\\). Differentiate with respect to \\(t\\) and divide by \\(\\frac{dx}{dt}=2t\\).",
    [
      "ap-calculus-bc"
    ],
    9
  ],
  [
    "parametric",
    "For \\(x=t^2-1\\) and \\(y=t^2-4t\\), at what \\(t\\) does the curve have a horizontal tangent?",
    [
      "\\(2\\)",
      "\\(0\\)",
      "\\(1\\)",
      "\\(4\\)"
    ],
    0,
    "A horizontal tangent needs \\(\\frac{dy}{dt}=2t-4=0\\) and \\(\\frac{dx}{dt}=2t\\ne0\\).",
    [
      "ap-calculus-bc"
    ],
    9
  ],
  [
    "parametric",
    "What is the length of \\(x=3t\\), \\(y=4t\\) on \\(0\\le t\\le2\\)?",
    [
      "\\(10\\)",
      "\\(5\\)",
      "\\(14\\)",
      "\\(\\sqrt{14}\\)"
    ],
    0,
    "The constant speed is \\(\\sqrt{3^2+4^2}=5\\). Integrate over a time interval of length \\(2\\).",
    [
      "ap-calculus-bc"
    ],
    9
  ],
  [
    "parametric",
    "A particle’s velocity is \\(\\mathbf{v}(t)=\\langle 2t,3t^2\\rangle\\) and its position at \\(t=0\\) is \\(\\langle1,-1\\rangle\\). What is its position at \\(t=2\\)?",
    [
      "\\(\\langle5,7\\rangle\\)",
      "\\(\\langle4,8\\rangle\\)",
      "\\(\\langle5,11\\rangle\\)",
      "\\(\\langle3,5\\rangle\\)"
    ],
    0,
    "Integrate the velocity to get displacement \\(\\langle4,8\\rangle\\), then add the initial position.",
    [
      "ap-calculus-bc"
    ],
    9
  ],
  [
    "parametric",
    "A particle has \\(\\mathbf{r}(t)=\\langle t^2,t^3\\rangle\\). What is its speed at \\(t=1\\)?",
    [
      "\\(\\sqrt{13}\\)",
      "\\(5\\)",
      "\\(13\\)",
      "\\(\\sqrt5\\)"
    ],
    0,
    "At \\(t=1\\) the velocity is \\(\\langle2,3\\rangle\\); its magnitude is \\(\\sqrt{13}\\).",
    [
      "ap-calculus-bc"
    ],
    9
  ],
  [
    "parametric",
    "For the polar curve \\(r=2\\cos\\theta\\), what is \\(\\frac{dy}{dx}\\) at \\(\\theta=\\frac{\\pi}4\\)?",
    [
      "\\(0\\)",
      "\\(1\\)",
      "\\(-1\\)",
      "Undefined"
    ],
    0,
    "In Cartesian coordinates \\(x=1+\\cos(2\\theta)\\), \\(y=\\sin(2\\theta)\\). At \\(\\frac{\\pi}4\\) the \\(\\theta\\)-derivatives are \\(-2\\) and \\(0\\).",
    [
      "ap-calculus-bc"
    ],
    9
  ],
  [
    "parametric",
    "What area is enclosed by the polar curve \\(r=2\\cos\\theta\\)?",
    [
      "\\(\\pi\\)",
      "\\(2\\pi\\)",
      "\\(4\\pi\\)",
      "\\(\\frac{\\pi}2\\)"
    ],
    0,
    "The equation describes the circle \\((x-1)^2+y^2=1\\), with area \\(\\pi\\).",
    [
      "ap-calculus-bc"
    ],
    9
  ],
  [
    "parametric",
    "What area lies inside \\(r=2\\) and outside \\(r=1\\) for \\(0\\le\\theta\\le\\frac\\pi3\\)?",
    [
      "\\(\\frac\\pi2\\)",
      "\\(\\frac\\pi3\\)",
      "\\(\\pi\\)",
      "\\(\\frac{3\\pi}2\\)"
    ],
    0,
    "Integrate \\(\\frac12(4-1)\\) over an angle of \\(\\frac\\pi3\\).",
    [
      "ap-calculus-bc"
    ],
    9
  ],
  [
    "parametric",
    "What area is swept between the pole and \\(r=\\theta^2\\) for \\(0\\le\\theta\\le1\\)?",
    [
      "\\(\\frac1{10}\\)",
      "\\(\\frac15\\)",
      "\\(\\frac16\\)",
      "\\(\\frac13\\)"
    ],
    0,
    "Integrate one half of \\(r^2\\), or \\(\\frac{\\theta^4}2\\), from \\(0\\) to \\(1\\).",
    [
      "ap-calculus-bc"
    ],
    9
  ],
  [
    "series",
    "What is the sum of \\(\\sum_{n=0}^{\\infty}3\\left(-\\frac12\\right)^n\\)?",
    [
      "\\(2\\)",
      "\\(6\\)",
      "\\(\\frac32\\)",
      "\\(-6\\)"
    ],
    0,
    "The geometric sum is \\(\\frac{3}{1+\\frac12}=2\\).",
    [
      "ap-calculus-bc"
    ],
    10
  ],
  [
    "series",
    "Which describes \\(\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}}n\\)?",
    [
      "Conditionally convergent",
      "Absolutely convergent",
      "Divergent by the term test",
      "Divergent by comparison with \\(\\sum\\frac1{n^2}\\)"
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
    "What is the radius of convergence of \\(\\sum_{n=1}^{\\infty}\\frac{n(x-2)^n}{5^n}\\)?",
    [
      "\\(5\\)",
      "\\(2\\)",
      "\\(\\frac15\\)",
      "\\(7\\)"
    ],
    0,
    "The limiting ratio of consecutive absolute terms is the distance from \\(x\\) to \\(2\\) divided by \\(5\\).",
    [
      "ap-calculus-bc"
    ],
    10
  ],
  [
    "series",
    "What is the interval of convergence of \\(\\sum_{n=1}^{\\infty}\\frac{x^n}{n\\cdot3^n}\\)?",
    [
      "\\([-3,3)\\)",
      "\\((-3,3)\\)",
      "\\([-3,3]\\)",
      "\\((-3,3]\\)"
    ],
    0,
    "The radius is \\(3\\). At \\(-3\\) the series is alternating harmonic; at \\(3\\) it is harmonic and diverges.",
    [
      "ap-calculus-bc"
    ],
    10
  ],
  [
    "series",
    "What is the degree-3 Maclaurin polynomial for \\(e^{2x}\\)?",
    [
      "\\(1+2x+2x^2+\\frac{4x^3}3\\)",
      "\\(1+2x+x^2+\\frac{x^3}3\\)",
      "\\(1+2x+4x^2+8x^3\\)",
      "\\(1+2x+2x^2+\\frac{8x^3}3\\)"
    ],
    0,
    "Substitute \\(2x\\) into \\(1+u+\\frac{u^2}{2!}+\\frac{u^3}{3!}\\).",
    [
      "ap-calculus-bc"
    ],
    10
  ],
  [
    "series",
    "What is the coefficient of \\(x^5\\) in the Maclaurin series for \\(\\sin(2x)\\)?",
    [
      "\\(\\frac4{15}\\)",
      "\\(\\frac1{120}\\)",
      "\\(-\\frac4{15}\\)",
      "\\(\\frac8{15}\\)"
    ],
    0,
    "The fifth-degree term is \\(\\frac{(2x)^5}{5!}\\), with coefficient \\(\\frac{32}{120}\\).",
    [
      "ap-calculus-bc"
    ],
    10
  ],
  [
    "series",
    "For \\(S=\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}}{n^2}\\), what error bound does the alternating-series remainder theorem give after four terms?",
    [
      "\\(\\frac1{25}\\)",
      "\\(\\frac1{16}\\)",
      "\\(\\frac15\\)",
      "\\(\\frac1{125}\\)"
    ],
    0,
    "The absolute error is at most the first omitted term’s magnitude, \\(\\frac1{5^2}\\).",
    [
      "ap-calculus-bc"
    ],
    10
  ],
  [
    "series",
    "Which comparison proves that \\(\\sum_{n=1}^{\\infty}\\frac1{n^2+3}\\) converges?",
    [
      "\\(\\frac1{n^2+3}\\le\\frac1{n^2}\\) and \\(\\sum\\frac1{n^2}\\) converges",
      "\\(\\frac1{n^2+3}\\le\\frac1n\\) and \\(\\sum\\frac1n\\) diverges",
      "\\(\\frac1{n^2+3}\\ge\\frac1{4n^2}\\) and \\(\\sum\\frac1{4n^2}\\) converges",
      "\\(\\frac1{n^2+3}\\) tends to \\(0\\), which guarantees convergence"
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
    "For \\(-1<x<1\\), which expression equals \\(\\sum_{n=1}^{\\infty}nx^{n-1}\\)?",
    [
      "\\(\\frac1{(1-x)^2}\\)",
      "\\(\\frac1{1-x}\\)",
      "\\(\\frac{x}{(1-x)^2}\\)",
      "\\(-\\frac1{(1-x)^2}\\)"
    ],
    0,
    "Differentiate the geometric series for \\(\\frac1{1-x}\\) term by term inside its convergence interval.",
    [
      "ap-calculus-bc"
    ],
    10
  ],
  [
    "series",
    "Using \\(e^t\\le e\\) on \\([0,1]\\), which bound follows directly from the Lagrange remainder theorem for the error of the degree-2 Maclaurin polynomial of \\(e^x\\) at \\(x=1\\)?",
    [
      "\\(\\frac e6\\)",
      "\\(\\frac e2\\)",
      "\\(\\frac e{24}\\)",
      "\\(\\frac16\\)"
    ],
    0,
    "The third derivative is \\(e^t\\), bounded by \\(e\\), and the third-order factor is \\(\\frac{1^3}{3!}\\).",
    [
      "ap-calculus-bc"
    ],
    10
  ],
  [
    "integrals",
    "What is \\(\\int_0^1 x e^x\\,dx\\)?",
    [
      "\\(1\\)",
      "\\(e-1\\)",
      "\\(e\\)",
      "\\(e-2\\)"
    ],
    0,
    "Integration by parts gives \\((x-1)e^x\\) as an antiderivative. Its endpoint difference is \\(0-(-1)\\).",
    [
      "ap-calculus-bc"
    ],
    6
  ],
  [
    "integrals",
    "What is the improper integral \\(\\int_1^\\infty \\frac4{x^3}\\,dx\\)?",
    [
      "\\(2\\)",
      "\\(4\\)",
      "\\(1\\)",
      "It diverges."
    ],
    0,
    "The antiderivative is \\(-\\frac2{x^2}\\). Its value at the upper limit approaches zero.",
    [
      "ap-calculus-bc"
    ],
    6
  ],
  [
    "integrals",
    "Use two Euler steps of size \\(0.5\\) for \\(y'=x+y\\), \\(y(0)=1\\). What is the estimate at \\(x=1\\)?",
    [
      "\\(2.5\\)",
      "\\(2\\)",
      "\\(2.25\\)",
      "\\(3\\)"
    ],
    0,
    "The first update is \\(y=1+0.5(1)=1.5\\). The second uses slope \\(0.5+1.5=2\\), giving \\(y=2.5\\).",
    [
      "ap-calculus-bc"
    ],
    7
  ],
  [
    "integrals",
    "For the logistic equation \\(P'=0.4P\\left(1-\\frac P{60}\\right)\\), at what population is \\(P'\\) greatest?",
    [
      "\\(30\\)",
      "\\(15\\)",
      "\\(48\\)",
      "\\(60\\)"
    ],
    0,
    "The growth rate is a downward parabola with zeros at \\(P=0\\) and \\(P=60\\), so the maximum is halfway between.",
    [
      "ap-calculus-bc"
    ],
    7
  ],
  [
    "integrals",
    "Which integral gives the arc length of \\(y=x^2\\) from \\(x=0\\) to \\(x=1\\)?",
    [
      "\\(\\int_0^1\\sqrt{1+4x^2}\\,dx\\)",
      "\\(\\int_0^1(1+4x^2)\\,dx\\)",
      "\\(\\int_0^1\\sqrt{1+x^4}\\,dx\\)",
      "\\(\\int_0^1\\sqrt{1+2x}\\,dx\\)"
    ],
    0,
    "Graph length uses \\(\\sqrt{1+(y')^2}\\); here \\(y'=2x\\).",
    [
      "ap-calculus-bc"
    ],
    8
  ],
  [
    "mechanics",
    "A cart’s velocity changes linearly from \\(-2\\,\\mathrm{m/s}\\) to \\(+6\\,\\mathrm{m/s}\\) over \\(4\\,\\mathrm{s}\\). What is its displacement?",
    [
      "\\(+8\\,\\mathrm m\\)",
      "\\(+16\\,\\mathrm m\\)",
      "\\(+24\\,\\mathrm m\\)",
      "\\(-8\\,\\mathrm m\\)"
    ],
    0,
    "Average velocity is \\(\\frac{-2+6}{2}=2\\,\\mathrm{m/s}\\). Multiply it by \\(4\\,\\mathrm s\\).",
    [
      "ap-physics-1"
    ],
    1
  ],
  [
    "mechanics",
    "Two balls leave the same horizontal ledge with horizontal speeds \\(v\\) and \\(2v\\). Neglect air resistance. What is the ratio of faster to slower horizontal ranges?",
    [
      "\\(2:1\\)",
      "\\(4:1\\)",
      "\\(\\sqrt2:1\\)",
      "\\(1:1\\)"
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
    "An object has acceleration \\(-3\\,\\mathrm{m/s^2}\\) and velocity \\(-2\\,\\mathrm{m/s}\\) at an instant. What is it doing?",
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
    "Blocks of \\(2\\,\\mathrm{kg}\\) and \\(3\\,\\mathrm{kg}\\) touch on a frictionless level surface. A \\(15\\,\\mathrm N\\) force pushes the \\(2\\,\\mathrm{kg}\\) block toward the \\(3\\,\\mathrm{kg}\\) block. What force does it exert on the \\(3\\,\\mathrm{kg}\\) block?",
    [
      "\\(9\\,\\mathrm N\\)",
      "\\(6\\,\\mathrm N\\)",
      "\\(15\\,\\mathrm N\\)",
      "\\(3\\,\\mathrm N\\)"
    ],
    0,
    "The system accelerates at \\(\\frac{15}{5}=3\\,\\mathrm{m/s^2}\\). The \\(3\\,\\mathrm{kg}\\) block needs \\(9\\,\\mathrm N\\).",
    [
      "ap-physics-1"
    ],
    2
  ],
  [
    "mechanics",
    "The maximum speed without skidding on a flat circular road depends on radius \\(r\\). What happens if \\(r\\) doubles and the friction coefficient stays fixed?",
    [
      "It is multiplied by \\(\\sqrt2\\).",
      "It doubles.",
      "It is halved.",
      "It does not change."
    ],
    0,
    "Static friction provides centripetal force, so \\(v_{\\max}=\\sqrt{\\mu_s g r}\\).",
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
    "A block starts and ends at rest while compressing an initially uncompressed spring \\(0.20\\,\\mathrm m\\). A person does \\(10\\,\\mathrm J\\) of work and friction dissipates \\(6\\,\\mathrm J\\). What is the spring constant?",
    [
      "\\(200\\,\\mathrm{N/m}\\)",
      "\\(100\\,\\mathrm{N/m}\\)",
      "\\(500\\,\\mathrm{N/m}\\)",
      "\\(800\\,\\mathrm{N/m}\\)"
    ],
    0,
    "The spring stores \\(4\\,\\mathrm J\\). Solve \\(4=\\frac{k(0.20)^2}{2}\\).",
    [
      "ap-physics-1"
    ],
    3
  ],
  [
    "mechanics",
    "A motor lifts a \\(20\\,\\mathrm{kg}\\) crate at \\(0.50\\,\\mathrm{m/s}\\) at constant speed. With \\(g=10\\,\\mathrm{m/s^2}\\) and no losses, what is the power?",
    [
      "\\(100\\,\\mathrm W\\)",
      "\\(40\\,\\mathrm W\\)",
      "\\(200\\,\\mathrm W\\)",
      "\\(400\\,\\mathrm W\\)"
    ],
    0,
    "The lifting force is \\(200\\,\\mathrm N\\). Power is \\(Fv=100\\,\\mathrm W\\).",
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
    "A force rises linearly from \\(0\\) to \\(80\\,\\mathrm N\\) in \\(0.020\\,\\mathrm s\\) and falls linearly to \\(0\\) in \\(0.030\\,\\mathrm s\\), always in the same direction. What impulse does it deliver?",
    [
      "\\(2.0\\,\\mathrm{N\\cdot s}\\)",
      "\\(1.6\\,\\mathrm{N\\cdot s}\\)",
      "\\(2.4\\,\\mathrm{N\\cdot s}\\)",
      "\\(4.0\\,\\mathrm{N\\cdot s}\\)"
    ],
    0,
    "The area under the graph is a triangle with base \\(0.050\\,\\mathrm s\\) and height \\(80\\,\\mathrm N\\).",
    [
      "ap-physics-1"
    ],
    4
  ],
  [
    "mechanics",
    "Two \\(1\\,\\mathrm{kg}\\) carts with velocities \\(+4\\,\\mathrm{m/s}\\) and \\(-2\\,\\mathrm{m/s}\\) collide and stick. With negligible external impulse, what is their final velocity?",
    [
      "\\(+1\\,\\mathrm{m/s}\\)",
      "\\(+2\\,\\mathrm{m/s}\\)",
      "\\(+3\\,\\mathrm{m/s}\\)",
      "\\(-1\\,\\mathrm{m/s}\\)"
    ],
    0,
    "Total initial momentum is \\(+2\\,\\mathrm{kg\\cdot m/s}\\), shared by \\(2\\,\\mathrm{kg}\\).",
    [
      "ap-physics-1"
    ],
    4
  ],
  [
    "mechanics",
    "A ball with initial downward speed \\(v\\) bounces straight upward at speed \\(v\\). Compare its change in momentum magnitude with that of an identical ball that comes to rest on impact.",
    [
      "Twice as large",
      "The same",
      "Half as large",
      "Zero for the bouncing ball"
    ],
    0,
    "The bounce changes momentum from \\(-mv\\) to \\(+mv\\), while stopping changes it from \\(-mv\\) to \\(0\\).",
    [
      "ap-physics-1"
    ],
    4
  ],
  [
    "rotation",
    "A beam pivots at its center. A \\(12\\,\\mathrm N\\) downward force acts \\(0.30\\,\\mathrm m\\) left of the pivot. What downward force \\(0.45\\,\\mathrm m\\) right of the pivot balances its torque?",
    [
      "\\(8\\,\\mathrm N\\)",
      "\\(18\\,\\mathrm N\\)",
      "\\(12\\,\\mathrm N\\)",
      "\\(4\\,\\mathrm N\\)"
    ],
    0,
    "The opposite torques balance when \\(0.45F=0.30(12)\\).",
    [
      "ap-physics-1"
    ],
    5
  ],
  [
    "rotation",
    "A wheel has rotational inertia \\(0.50\\,\\mathrm{kg\\cdot m^2}\\) and constant net torque \\(2.0\\,\\mathrm{N\\cdot m}\\). Starting at rest, what is its angular speed after \\(3.0\\,\\mathrm{s}\\)?",
    [
      "\\(12\\,\\mathrm{rad/s}\\)",
      "\\(4\\,\\mathrm{rad/s}\\)",
      "\\(3\\,\\mathrm{rad/s}\\)",
      "\\(1\\,\\mathrm{rad/s}\\)"
    ],
    0,
    "The angular acceleration is \\(4\\,\\mathrm{rad/s^2}\\), so angular speed grows to \\(12\\,\\mathrm{rad/s}\\).",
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
    "\\(L\\) is conserved and \\(K=\\frac{L^2}{2I}\\). Pulling the arms inward takes work.",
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
    "The disk has lower \\(\\frac{I}{mR^2}\\), so a larger share of its energy becomes translational kinetic energy.",
    [
      "ap-physics-1"
    ],
    6
  ],
  [
    "rotation",
    "A \\(2\\,\\mathrm{kg}\\) point mass moves at \\(3\\,\\mathrm{m/s}\\) on a straight line that passes \\(0.50\\,\\mathrm{m}\\) from the origin. What is its angular momentum magnitude about the origin?",
    [
      "\\(3\\,\\mathrm{kg\\cdot m^2/s}\\)",
      "\\(1.5\\,\\mathrm{kg\\cdot m^2/s}\\)",
      "\\(6\\,\\mathrm{kg\\cdot m^2/s}\\)",
      "\\(12\\,\\mathrm{kg\\cdot m^2/s}\\)"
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
    "An ideal spring oscillator’s mass increases from \\(m\\) to \\(4m\\) with no change to the spring. What happens to its period?",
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
    "Identical pendulums swing by \\(2^\\circ\\) and \\(4^\\circ\\). In the small-angle model, how do their periods compare?",
    [
      "They are equal.",
      "The \\(4^\\circ\\) pendulum takes twice as long.",
      "The \\(4^\\circ\\) pendulum takes half as long.",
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
    "A cube floats in water with \\(70\\%\\) submerged. What percentage is submerged in liquid \\(1.4\\) times as dense as water?",
    [
      "\\(50\\%\\)",
      "\\(70\\%\\)",
      "\\(98\\%\\)",
      "\\(35\\%\\)"
    ],
    0,
    "Submerged fraction equals the ratio of cube density to liquid density, so divide \\(0.70\\) by \\(1.4\\).",
    [
      "ap-physics-1"
    ],
    8
  ],
  [
    "fluids",
    "In incompressible steady flow a pipe narrows from area \\(A\\) to \\(\\frac{A}{3}\\). What happens to fluid speed?",
    [
      "It triples.",
      "It decreases to one third.",
      "It increases ninefold.",
      "It stays the same."
    ],
    0,
    "Conservation of volume flow requires \\(Av\\) to stay constant.",
    [
      "ap-physics-1"
    ],
    8
  ],
  [
    "fluids",
    "In a stationary liquid of density \\(\\rho\\), \\(Q\\) is \\(0.30\\,\\mathrm m\\) deeper than \\(P\\). What is \\(p_Q-p_P\\)?",
    [
      "\\(\\rho g(0.30\\,\\mathrm m)\\)",
      "\\(-\\rho g(0.30\\,\\mathrm m)\\)",
      "Atmospheric pressure plus \\(\\rho g(0.30\\,\\mathrm m)\\)",
      "Zero if the walls are vertical"
    ],
    0,
    "Pressure rises by \\(\\rho g\\) per unit depth. Surface pressure cancels.",
    [
      "ap-physics-1"
    ],
    8
  ],
  [
    "thermo",
    "A sealed rigid container of ideal gas is heated from \\(300\\,\\mathrm K\\) to \\(450\\,\\mathrm K\\). By what factor does its pressure change?",
    [
      "\\(\\frac{3}{2}\\)",
      "\\(\\frac{2}{3}\\)",
      "\\(\\frac{9}{4}\\)",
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
    "An ideal gas expands from \\(V\\) to \\(3V\\) at constant pressure \\(P\\). How much work does it do?",
    [
      "\\(2PV\\)",
      "\\(3PV\\)",
      "\\(-2PV\\)",
      "\\(0\\)"
    ],
    0,
    "The pressure–volume area is \\(P(3V-V)=2PV\\).",
    [
      "ap-physics-2"
    ],
    1
  ],
  [
    "thermo",
    "Mix \\(100\\,\\mathrm g\\) of water at \\(80^\\circ\\mathrm C\\) with \\(300\\,\\mathrm g\\) at \\(20^\\circ\\mathrm C\\) in an ideal insulated container. What is the resulting temperature?",
    [
      "\\(35 ^\\circ\\mathrm C\\)",
      "\\(50 ^\\circ\\mathrm C\\)",
      "\\(65 ^\\circ\\mathrm C\\)",
      "\\(40 ^\\circ\\mathrm C\\)"
    ],
    0,
    "Equal specific heats imply \\(100(80-T)=300(T-20)\\).",
    [
      "ap-physics-2"
    ],
    1
  ],
  [
    "electricity",
    "Equal positive charges occupy \\(x=-a\\) and \\(x=+a\\). Taking \\(V=0\\) at infinity, what are field and potential at the origin?",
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
    "A \\(-2\\,\\mathrm{nC}\\) particle moves from \\(10\\,\\mathrm V\\) to \\(40\\,\\mathrm V\\). How does its potential energy change?",
    [
      "It decreases by \\(60\\,\\mathrm{nJ}\\).",
      "It increases by \\(60\\,\\mathrm{nJ}\\).",
      "It decreases by \\(15\\,\\mathrm{nJ}\\).",
      "It increases by \\(15\\,\\mathrm{nJ}\\)."
    ],
    0,
    "Use \\(\\Delta U=q\\Delta V=(-2\\,\\mathrm{nC})(30\\,\\mathrm V)\\).",
    [
      "ap-physics-2"
    ],
    2
  ],
  [
    "electricity",
    "At distance \\(r\\) from a point charge, the field magnitude is \\(E\\) and potential relative to infinity is \\(V\\). What are their values at \\(3r\\)?",
    [
      "\\(\\frac E9 \\text{ and } \\frac V3\\)",
      "\\(\\frac E3 \\text{ and } \\frac V3\\)",
      "\\(\\frac E9 \\text{ and } \\frac V9\\)",
      "\\(3E \\text{ and }9V\\)"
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
    "A \\(12\\,\\mathrm V\\) ideal battery powers a \\(2\\,\\Omega\\) resistor in series with a parallel pair of \\(4\\,\\Omega\\) resistors. What current flows through either \\(4\\,\\Omega\\) resistor?",
    [
      "\\(1.5\\,\\mathrm{A}\\)",
      "\\(3\\,\\mathrm{A}\\)",
      "\\(6\\,\\mathrm{A}\\)",
      "\\(0.75\\,\\mathrm{A}\\)"
    ],
    0,
    "The pair has resistance \\(2\\,\\Omega\\). The current is \\(3\\,\\mathrm A\\) before splitting equally.",
    [
      "ap-physics-2"
    ],
    3
  ],
  [
    "electricity",
    "A resistor alone across an ideal battery dissipates \\(P\\). An identical resistor is added in series. What is the original resistor’s power now?",
    [
      "\\(\\frac P4\\)",
      "\\(\\frac P2\\)",
      "\\(P\\)",
      "\\(2P\\)"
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
    "Charge is fixed, and \\(V=\\frac{Q}{C}\\).",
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
    "A positive particle follows a circle of radius \\(r\\) in a uniform magnetic field. What is the new radius if its speed doubles and field magnitude halves?",
    [
      "\\(4r\\)",
      "\\(2r\\)",
      "\\(r\\)",
      "\\(\\frac r4\\)"
    ],
    0,
    "Magnetic and centripetal forces give \\(r=\\frac{mv}{qB}\\); each change doubles the radius.",
    [
      "ap-physics-2"
    ],
    4
  ],
  [
    "optics",
    "Light goes from air into glass of index \\(1.50\\). Incidence is \\(30^\\circ\\) from the normal. What is the sine of the refracted angle?",
    [
      "\\(\\frac{1}{3}\\)",
      "\\(\\frac{1}{2}\\)",
      "\\(\\frac{3}{4}\\)",
      "1"
    ],
    0,
    "Snell’s law gives \\(\\frac{1}{1.50}\\sin 30^\\circ=\\frac13\\).",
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
    "A ray travels from glass of index \\(1.50\\) to air. What is the sine of the critical angle from the normal?",
    [
      "\\(\\frac{2}{3}\\)",
      "\\(\\frac{1}{3}\\)",
      "\\(\\frac{3}{4}\\)",
      "1"
    ],
    0,
    "At the critical angle the refracted ray is at \\(90^\\circ\\). Snell’s law gives \\(\\frac{1}{1.50}\\).",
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
    "At small angles the spacing is \\(\\frac{\\lambda L}{d}\\).",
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
    "A fixed–fixed string has fundamental frequency \\(60\\,\\mathrm{Hz}\\). Which frequency has exactly three antinodes?",
    [
      "\\(180\\,\\mathrm{Hz}\\)",
      "\\(90\\,\\mathrm{Hz}\\)",
      "\\(120\\,\\mathrm{Hz}\\)",
      "\\(240\\,\\mathrm{Hz}\\)"
    ],
    0,
    "Harmonic \\(n\\) has \\(n\\) antinodes and frequency \\(n\\) times the fundamental.",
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
    "Maximum kinetic energy is \\(hf\\) minus the metal’s fixed work function.",
    [
      "ap-physics-2"
    ],
    7
  ],
  [
    "modern",
    "An atom drops from \\(-1.5\\,\\mathrm{eV}\\) to \\(-4.0\\,\\mathrm{eV}\\). What is the emitted photon energy?",
    [
      "\\(2.5\\,\\mathrm{eV}\\)",
      "\\(5.5\\,\\mathrm{eV}\\)",
      "\\(-2.5\\,\\mathrm{eV}\\)",
      "\\(4.0\\,\\mathrm{eV}\\)"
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
    "A particle’s position is \\(x(t)=t^3-6t^2+9t\\) meters. What total distance does it travel from \\(0\\) to \\(4\\,\\mathrm s\\)?",
    [
      "\\(12\\,\\mathrm{m}\\)",
      "\\(4\\,\\mathrm{m}\\)",
      "\\(8\\,\\mathrm{m}\\)",
      "\\(16\\,\\mathrm{m}\\)"
    ],
    0,
    "Velocity changes sign at \\(1\\,\\mathrm s\\) and \\(3\\,\\mathrm s\\). Positions at \\(0,1,3,4\\,\\mathrm s\\) are \\(0,4,0,4\\,\\mathrm m\\).",
    [
      "ap-physics-c-mechanics"
    ],
    1
  ],
  [
    "mechanics",
    "A particle has \\(v(t)=2t-t^2\\) in \\(\\mathrm{m/s}\\). What is its displacement from \\(0\\) to \\(3\\,\\mathrm s\\)?",
    [
      "\\(0\\,\\mathrm{m}\\)",
      "\\(3\\,\\mathrm{m}\\)",
      "\\(-3\\,\\mathrm{m}\\)",
      "\\(9\\,\\mathrm{m}\\)"
    ],
    0,
    "Integrating gives \\(\\left[t^2-\\frac{t^3}{3}\\right]_0^3\\), which is zero.",
    [
      "ap-physics-c-mechanics"
    ],
    1
  ],
  [
    "mechanics",
    "A bead has \\(x(t)=2t^2\\) and \\(y(t)=t^3\\) in meters. What is its speed at \\(1\\,\\mathrm s\\)?",
    [
      "\\(5\\,\\mathrm{m/s}\\)",
      "\\(7\\,\\mathrm{m/s}\\)",
      "\\(\\sqrt{13}\\,\\mathrm{m/s}\\)",
      "\\(25\\,\\mathrm{m/s}\\)"
    ],
    0,
    "The velocity components are \\(4\\,\\mathrm{m/s}\\) and \\(3\\,\\mathrm{m/s}\\), with magnitude \\(5\\,\\mathrm{m/s}\\).",
    [
      "ap-physics-c-mechanics"
    ],
    1
  ],
  [
    "mechanics",
    "A \\(2\\,\\mathrm{kg}\\) cart starts at rest. A net force \\(F(t)=6t^2\\,\\mathrm N\\) acts along \\(+x\\). What is its speed at \\(2\\,\\mathrm s\\)?",
    [
      "\\(8\\,\\mathrm{m/s}\\)",
      "\\(4\\,\\mathrm{m/s}\\)",
      "\\(12\\,\\mathrm{m/s}\\)",
      "\\(24\\,\\mathrm{m/s}\\)"
    ],
    0,
    "Acceleration is \\(3t^2\\). Integrating gives \\(v=t^3\\).",
    [
      "ap-physics-c-mechanics"
    ],
    2
  ],
  [
    "mechanics",
    "A mass \\(m\\) starts with speed \\(v_0\\) and experiences only a linear drag force whose component along its initial direction is \\(-bv\\), with \\(b\\) positive. When does its speed reach \\(\\frac{v_0}{4}\\)?",
    [
      "\\(\\frac{m\\ln(4)}b\\)",
      "\\(\\frac m{4b}\\)",
      "\\(\\frac{4m}b\\)",
      "\\(\\frac{b\\ln(4)}m\\)"
    ],
    0,
    "Solve \\(m\\frac{dv}{dt}=-bv\\) to get \\(v=v_0\\exp\\left(-\\frac{bt}{m}\\right)\\), then set the exponential to \\(\\frac14\\).",
    [
      "ap-physics-c-mechanics"
    ],
    2
  ],
  [
    "mechanics",
    "A bead travels around a circle of radius \\(2\\,\\mathrm m\\) with speed \\(v(t)=3t\\) in \\(\\mathrm{m/s}\\). What is its acceleration magnitude at \\(1\\,\\mathrm s\\)?",
    [
      "\\(\\frac{\\sqrt{117}}2\\,\\mathrm{m/s^2}\\)",
      "\\(\\frac92\\,\\mathrm{m/s^2}\\)",
      "\\(3\\,\\mathrm{m/s^2}\\)",
      "\\(\\frac{15}2\\,\\mathrm{m/s^2}\\)"
    ],
    0,
    "Tangential and radial components are \\(3\\,\\mathrm{m/s^2}\\) and \\(\\frac92\\,\\mathrm{m/s^2}\\). They are perpendicular.",
    [
      "ap-physics-c-mechanics"
    ],
    2
  ],
  [
    "mechanics",
    "A force \\(F(x)=(6x-3x^2)\\,\\mathrm N\\) acts along \\(x\\). What work does it do from \\(x=0\\) to \\(x=3\\,\\mathrm m\\)?",
    [
      "\\(0\\,\\mathrm{J}\\)",
      "\\(9\\,\\mathrm{J}\\)",
      "\\(-9\\,\\mathrm{J}\\)",
      "\\(27\\,\\mathrm{J}\\)"
    ],
    0,
    "The integral is \\(\\left[3x^2-x^3\\right]_0^3\\), which equals zero.",
    [
      "ap-physics-c-mechanics"
    ],
    3
  ],
  [
    "mechanics",
    "A conservative force is \\(F(x)=-8x^3\\) in SI units. If \\(U(0)=0\\), what is \\(U\\) at \\(x=2\\,\\mathrm m\\)?",
    [
      "\\(32\\,\\mathrm{J}\\)",
      "\\(-32\\,\\mathrm{J}\\)",
      "\\(16\\,\\mathrm{J}\\)",
      "\\(64\\,\\mathrm{J}\\)"
    ],
    0,
    "\\(F=-\\frac{dU}{dx}\\), so integrating \\(8x^3\\) gives \\(U=2x^4\\).",
    [
      "ap-physics-c-mechanics"
    ],
    3
  ],
  [
    "mechanics",
    "A particle has \\(v(t)=2t\\), \\(x(0)=0\\), and \\(F(x)=3x\\) in SI units. What instantaneous power does this force deliver at \\(2\\,\\mathrm s\\)?",
    [
      "\\(48\\,\\mathrm{W}\\)",
      "\\(24\\,\\mathrm{W}\\)",
      "\\(16\\,\\mathrm{W}\\)",
      "\\(96\\,\\mathrm{W}\\)"
    ],
    0,
    "Integrate velocity to get \\(x=t^2\\). Then \\(F=12\\,\\mathrm N\\) and \\(v=4\\,\\mathrm{m/s}\\) at \\(2\\,\\mathrm s\\), so \\(Fv=48\\,\\mathrm W\\).",
    [
      "ap-physics-c-mechanics"
    ],
    3
  ],
  [
    "mechanics",
    "A \\(3\\,\\mathrm{kg}\\) object initially moves at \\(-2\\,\\mathrm{m/s}\\). A force \\(F(t)=12t(1-t)\\,\\mathrm N\\) acts from \\(0\\) to \\(1\\,\\mathrm s\\). What is the final momentum?",
    [
      "\\(-4\\,\\mathrm{kg\\cdot m/s}\\)",
      "\\(-8\\,\\mathrm{kg\\cdot m/s}\\)",
      "\\(2\\,\\mathrm{kg\\cdot m/s}\\)",
      "\\(-2\\,\\mathrm{kg\\cdot m/s}\\)"
    ],
    0,
    "The impulse is the time integral, \\(2\\,\\mathrm{N\\cdot s}\\). Add it to \\(-6\\,\\mathrm{kg\\cdot m/s}\\).",
    [
      "ap-physics-c-mechanics"
    ],
    4
  ],
  [
    "mechanics",
    "A rod extends from \\(x=0\\) to \\(L\\) with linear density \\(\\lambda(x)=Cx^2\\). Where is its center of mass?",
    [
      "\\(\\frac{3L}4\\)",
      "\\(\\frac L2\\)",
      "\\(\\frac{2L}3\\)",
      "\\(\\frac{4L}5\\)"
    ],
    0,
    "Divide the first mass moment \\(\\frac{CL^4}{4}\\) by the mass \\(\\frac{CL^3}{3}\\).",
    [
      "ap-physics-c-mechanics"
    ],
    4
  ],
  [
    "mechanics",
    "Two initially stationary carts push apart on a frictionless track. The first has twice the mass of the second. What is \\(\\frac{K_1}{K_2}\\) afterward?",
    [
      "\\(\\frac{1}{2}\\)",
      "\\(\\frac{1}{4}\\)",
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
    "A rod from \\(x=0\\) to \\(L\\) has density \\(\\lambda(x)=Cx\\) and total mass \\(M\\). Find its moment of inertia about a perpendicular axis through \\(x=0\\).",
    [
      "\\(\\frac{ML^2}2\\)",
      "\\(\\frac{ML^2}3\\)",
      "\\(\\frac{ML^2}4\\)",
      "\\(\\frac{2ML^2}3\\)"
    ],
    0,
    "Integrate \\(x^2\\lambda(x)\\) to obtain \\(\\frac{CL^4}{4}\\); the mass is \\(\\frac{CL^2}{2}\\).",
    [
      "ap-physics-c-mechanics"
    ],
    5
  ],
  [
    "rotation",
    "A wheel with moment of inertia \\(4\\,\\mathrm{kg\\cdot m^2}\\) starts at rest. The net torque is \\(12t\\,\\mathrm{N\\cdot m}\\). What angular displacement occurs in \\(2\\,\\mathrm s\\)?",
    [
      "\\(4\\,\\mathrm{rad}\\)",
      "\\(3\\,\\mathrm{rad}\\)",
      "\\(6\\,\\mathrm{rad}\\)",
      "\\(8\\,\\mathrm{rad}\\)"
    ],
    0,
    "Angular acceleration is \\(3t\\). Integrating twice from rest gives \\(\\theta-\\theta_0=\\frac{t^3}{2}\\).",
    [
      "ap-physics-c-mechanics"
    ],
    5
  ],
  [
    "rotation",
    "A rigid wheel starts with angular velocity \\(3\\,\\mathrm{rad/s}\\) and slows under constant angular acceleration \\(-2\\,\\mathrm{rad/s^2}\\). Through what angle does it turn before stopping?",
    [
      "\\(2.25\\,\\mathrm{rad}\\)",
      "\\(1.50\\,\\mathrm{rad}\\)",
      "\\(4.50\\,\\mathrm{rad}\\)",
      "\\(0.75\\,\\mathrm{rad}\\)"
    ],
    0,
    "It takes \\(1.5\\,\\mathrm s\\) to stop. Average angular velocity is \\(1.5\\,\\mathrm{rad/s}\\), yielding \\(2.25\\,\\mathrm{rad}\\).",
    [
      "ap-physics-c-mechanics"
    ],
    5
  ],
  [
    "rotation",
    "A net torque \\(\\tau(\\theta)=8\\theta\\,\\mathrm{N\\cdot m}\\) acts in the direction of increasing angle from \\(\\theta=0\\) to \\(2\\,\\mathrm{rad}\\). What is the increase in rotational kinetic energy?",
    [
      "\\(16\\,\\mathrm{J}\\)",
      "\\(8\\,\\mathrm{J}\\)",
      "\\(32\\,\\mathrm{J}\\)",
      "\\(4\\,\\mathrm{J}\\)"
    ],
    0,
    "Integrate torque with respect to angle: \\(\\left[4\\theta^2\\right]_0^2\\).",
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
      "\\(\\frac{1}{3}\\)",
      "1",
      "9"
    ],
    0,
    "Angular momentum is conserved, and \\(K=\\frac{L^2}{2I}\\).",
    [
      "ap-physics-c-mechanics"
    ],
    6
  ],
  [
    "rotation",
    "A solid disk rolls without slipping from rest down a height \\(h\\) without energy loss. What is its final speed?",
    [
      "\\(\\sqrt{\\frac{4gh}3}\\)",
      "\\(\\sqrt{2gh}\\)",
      "\\(\\sqrt{gh}\\)",
      "\\(\\sqrt{\\frac{2gh}3}\\)"
    ],
    0,
    "\\(I=\\frac{mR^2}{2}\\) and \\(\\omega=\\frac vR\\) give \\(mgh=\\frac{mv^2}{2}+\\frac{mv^2}{4}\\).",
    [
      "ap-physics-c-mechanics"
    ],
    6
  ],
  [
    "waves",
    "An oscillator obeys \\(x(t)=A\\cos(\\omega t)\\). What fraction of its total energy is kinetic when \\(x=\\frac A3\\)?",
    [
      "\\(\\frac{8}{9}\\)",
      "\\(\\frac{1}{9}\\)",
      "\\(\\frac{1}{3}\\)",
      "\\(\\frac{2}{3}\\)"
    ],
    0,
    "Potential energy scales as displacement squared, so it accounts for \\(\\frac19\\).",
    [
      "ap-physics-c-mechanics"
    ],
    7
  ],
  [
    "waves",
    "A mass \\(m\\) moves in \\(U(x)=U_0+a(x-1)^2+b(x-1)^4\\), with \\(a\\) and \\(b\\) positive. What is its small-oscillation angular frequency near \\(x=1\\)?",
    [
      "\\(\\sqrt{\\frac{2a}m}\\)",
      "\\(\\sqrt{\\frac am}\\)",
      "\\(\\sqrt{\\frac{4b}m}\\)",
      "\\(\\sqrt{\\frac{2b}m}\\)"
    ],
    0,
    "The local linear restoring force is \\(-2a(x-1)\\), so the effective spring constant is \\(2a\\).",
    [
      "ap-physics-c-mechanics"
    ],
    7
  ],
  [
    "waves",
    "An oscillator has \\(x(0)=0\\) and \\(v(0)=-v_0\\), where \\(v_0\\) is positive. Which function satisfies both and has angular frequency \\(\\omega\\)?",
    [
      "\\(-\\frac{v_0}{\\omega}\\sin(\\omega t)\\)",
      "\\(\\frac{v_0}{\\omega}\\sin(\\omega t)\\)",
      "\\(-\\frac{v_0}{\\omega}\\cos(\\omega t)\\)",
      "\\(-v_0\\omega\\sin(\\omega t)\\)"
    ],
    0,
    "Sine vanishes at \\(t=0\\). Its coefficient times \\(\\omega\\) must equal \\(-v_0\\).",
    [
      "ap-physics-c-mechanics"
    ],
    7
  ],
  [
    "electricity",
    "A uniformly charged insulating sphere of radius \\(R\\) has volume charge density \\(\\rho>0\\). What is the field at \\(r=\\frac R2\\)?",
    [
      "\\(\\frac{\\rho R}{6\\varepsilon_0}\\) outward",
      "\\(\\frac{\\rho R}{3\\varepsilon_0}\\) outward",
      "\\(\\frac{\\rho R}{2\\varepsilon_0}\\) outward",
      "Zero"
    ],
    0,
    "Gauss’s law gives \\(E=\\frac{\\rho r}{3\\varepsilon_0}\\) inside.",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    1
  ],
  [
    "electricity",
    "A point charge \\(q\\) lies at the center of a cube. What outward electric flux crosses one face?",
    [
      "\\(\\frac q{6\\varepsilon_0}\\)",
      "\\(\\frac q{4\\varepsilon_0}\\)",
      "\\(\\frac q{\\varepsilon_0}\\)",
      "Zero"
    ],
    0,
    "Total outward flux is \\(\\frac q{\\varepsilon_0}\\); symmetry divides it among six faces.",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    1
  ],
  [
    "electricity",
    "What is the electric field magnitude above a single infinite nonconducting sheet with uniform positive surface charge density \\(\\sigma\\) in vacuum?",
    [
      "\\(\\frac{\\sigma}{2\\varepsilon_0}\\)",
      "\\(\\frac{\\sigma}{\\varepsilon_0}\\)",
      "\\(\\frac{2\\sigma}{\\varepsilon_0}\\)",
      "Zero"
    ],
    0,
    "A Gaussian pillbox encloses \\(\\sigma A\\) and has two equal faces carrying outward flux.",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    1
  ],
  [
    "electricity",
    "Along \\(x\\), \\(E_x(x)=4x^3\\) in SI units. What is \\(V(2\\,\\mathrm m)-V(1\\,\\mathrm m)\\)?",
    [
      "\\(-15\\,\\mathrm{V}\\)",
      "\\(15\\,\\mathrm{V}\\)",
      "\\(-16\\,\\mathrm{V}\\)",
      "\\(-7\\,\\mathrm{V}\\)"
    ],
    0,
    "The potential difference is the negative of \\(\\left[x^4\\right]_1^2\\).",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    2
  ],
  [
    "electricity",
    "A charge \\(+q\\) is at \\(x=-a\\) and \\(-q\\) is at \\(x=+a\\). What is the potential and field at the origin, with zero potential at infinity?",
    [
      "\\(V=0\\) and the field points in \\(+x\\)",
      "\\(V=0\\) and the field is zero",
      "\\(V>0\\) and the field is zero",
      "\\(V=0\\) and the field points in \\(-x\\)"
    ],
    0,
    "The scalar potentials cancel. Both electric fields point toward \\(+x\\).",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    2
  ],
  [
    "electricity",
    "In a region \\(V(x,y)=3x^2-4xy\\) in SI units. What is \\(E_y\\) at \\((2,1)\\)?",
    [
      "\\(8\\,\\mathrm{V/m}\\)",
      "\\(-8\\,\\mathrm{V/m}\\)",
      "\\(4\\,\\mathrm{V/m}\\)",
      "\\(-4\\,\\mathrm{V/m}\\)"
    ],
    0,
    "Compute \\(-\\frac{\\partial V}{\\partial y}=4x\\).",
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
    "\\(Q\\) stays fixed and capacitance halves. \\(U=\\frac{Q^2}{2C}\\) therefore doubles.",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    3
  ],
  [
    "electricity",
    "A neutral conductor encloses a cavity holding an isolated charge \\(+q\\). What net charge appears on its outer surface?",
    [
      "\\(+q\\)",
      "\\(-q\\)",
      "\\(0\\)",
      "\\(+2q\\)"
    ],
    0,
    "A Gaussian surface in the conducting metal requires \\(-q\\) on the cavity wall. The conductor stays neutral.",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    3
  ],
  [
    "electricity",
    "How much energy is stored when a \\(4\\,\\mu\\mathrm F\\) capacitor is charged from zero to \\(6\\,\\mu\\mathrm C\\)?",
    [
      "\\(4.5\\,\\mu\\mathrm J\\)",
      "\\(9\\,\\mu\\mathrm J\\)",
      "\\(12\\,\\mu\\mathrm J\\)",
      "\\(36\\,\\mu\\mathrm J\\)"
    ],
    0,
    "Integrate \\(\\frac qC\\) over charge to get \\(\\frac{Q^2}{2C}\\), or \\(\\frac{36}{8}\\,\\mu\\mathrm J\\).",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    3
  ],
  [
    "electricity",
    "A capacitor discharges through resistance \\(R\\). When does its current magnitude reach one tenth of its initial value?",
    [
      "\\(RC\\ln(10)\\)",
      "\\(\\frac{RC}{10}\\)",
      "\\(10RC\\)",
      "\\(RC\\ln(2)\\)"
    ],
    0,
    "The current magnitude decays by \\(\\exp\\left(-\\frac{t}{RC}\\right)\\).",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    4
  ],
  [
    "electricity",
    "An initially uncharged capacitor \\(C\\) is placed in series with resistor \\(R\\) and ideal battery \\(V\\). What is its stored energy at \\(t=RC\\ln(2)\\)?",
    [
      "\\(\\frac{CV^2}8\\)",
      "\\(\\frac{CV^2}4\\)",
      "\\(\\frac{CV^2}2\\)",
      "\\(\\frac{CV^2}{16}\\)"
    ],
    0,
    "At that time capacitor voltage is \\(\\frac V2\\), and energy is \\(\\frac{C(V/2)^2}{2}\\).",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    4
  ],
  [
    "electricity",
    "A wire is stretched to twice its length with uniform cross section, unchanged volume, and unchanged resistivity. If its initial resistance is \\(R\\), what is the new resistance?",
    [
      "\\(4R\\)",
      "\\(2R\\)",
      "\\(\\frac R2\\)",
      "\\(R\\)"
    ],
    0,
    "The length doubles and the area halves. Resistance is \\(\\frac{\\rho L}{A}\\).",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    4
  ],
  [
    "magnetism",
    "A long solid wire of radius \\(R\\) carries current \\(I\\) uniformly across its cross section. What magnetic field magnitude is found at \\(r=\\frac R2\\)?",
    [
      "\\(\\frac{\\mu_0 I}{4\\pi R}\\)",
      "\\(\\frac{\\mu_0 I}{2\\pi R}\\)",
      "\\(\\frac{\\mu_0 I}{\\pi R}\\)",
      "\\(\\frac{\\mu_0 I}{8\\pi R}\\)"
    ],
    0,
    "The enclosed current is \\(\\frac I4\\) and the Ampèrian path circumference is \\(\\pi R\\).",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    5
  ],
  [
    "magnetism",
    "A straight wire on the \\(x\\)-axis carries current in \\(+x\\). A positive charge at \\((0,y,0)\\), \\(y>0\\), moves in \\(+x\\). Which way is the magnetic force?",
    [
      "\\(-y\\)",
      "\\(+y\\)",
      "\\(+z\\)",
      "\\(-z\\)"
    ],
    0,
    "At that point \\(\\mathbf B\\) points in \\(+z\\). The vector product of \\(+x\\) and \\(+z\\) points in \\(-y\\).",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    5
  ],
  [
    "magnetism",
    "A current loop of area \\(A\\) carries current \\(I\\) in field \\(B\\). Its magnetic moment makes \\(60^\\circ\\) with the field. What is its potential energy with zero at \\(90^\\circ\\)?",
    [
      "\\(-\\frac{IAB}2\\)",
      "\\(\\frac{IAB}2\\)",
      "\\(-\\frac{\\sqrt3\\,IAB}2\\)",
      "\\(0\\)"
    ],
    0,
    "Use \\(U=-\\mu B\\cos\\theta\\) with \\(\\mu=IA\\).",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    5
  ],
  [
    "magnetism",
    "The flux through a loop is \\(\\Phi(t)=(6t-2t^2)\\,\\mathrm{Wb}\\). When does induced emf first vanish for nonnegative \\(t\\)?",
    [
      "\\(1.5\\,\\mathrm{s}\\)",
      "\\(0\\,\\mathrm{s}\\)",
      "\\(2\\,\\mathrm{s}\\)",
      "\\(3\\,\\mathrm{s}\\)"
    ],
    0,
    "By Faraday’s law the emf vanishes when \\(\\frac{d\\Phi}{dt}=6-4t=0\\).",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    6
  ],
  [
    "magnetism",
    "A conducting bar of length \\(\\ell\\) moves along conducting rails at speed \\(at\\), perpendicular to the uniform field \\(B\\) and to its length. The field is perpendicular to the rail plane. With circuit resistance \\(R\\) and negligible self-inductance, what energy is dissipated from \\(0\\) to \\(T\\)?",
    [
      "\\(\\frac{B^2\\ell^2a^2T^3}{3R}\\)",
      "\\(\\frac{B^2\\ell^2a^2T^2}{2R}\\)",
      "\\(\\frac{B\\ell aT^2}{2R}\\)",
      "\\(\\frac{B^2\\ell^2a^2T^3}{R}\\)"
    ],
    0,
    "Emf is \\(B\\ell at\\). Integrate emf squared divided by \\(R\\) over time.",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    6
  ],
  [
    "magnetism",
    "A loop of area \\(A\\) rotates in a uniform field \\(B\\) so its normal makes angle \\(\\omega t\\) with the field. What is the maximum emf magnitude?",
    [
      "\\(BA\\omega\\)",
      "\\(\\frac{BA}{\\omega}\\)",
      "\\(BA\\omega^2\\)",
      "\\(BA\\)"
    ],
    0,
    "The flux is \\(BA\\cos(\\omega t)\\); the magnitude of its derivative peaks at \\(BA\\omega\\).",
    [
      "ap-physics-c-electricity-and-magnetism"
    ],
    6
  ]
];
