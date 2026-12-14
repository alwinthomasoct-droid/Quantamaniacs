# Lesson content. Edit here; templates render it automatically.
LEVELS = [{'ana': 'A secret handshake. Friends who know the trick understand each other; strangers just see nonsense. '
         'Moving every letter a fixed number of steps along the alphabet is the simplest such trick, and the '
         'number of steps is the key.',
  'eli': 'Imagine passing notes in class where every letter is moved 3 steps along the alphabet. Only your '
         'friend knows the trick, so the teacher just sees nonsense.',
  'gp': 'Crack the lock: slide the shift until KHOOR becomes a real English word.',
  'intro': 'Everything ahead rests on four small ideas: secret codes, remainders (clock maths), repeating '
           'patterns and probability. This level gives you the toolkit.',
  'look': 'Top row: the locked letters. Bottom row: your decoded letters. The gold arrows show the shift you '
          'chose. Nothing here is secure; it is a 2,000-year-old toy cipher.',
  'm': 'Shift cipher: C = (P + k) mod 26\n'
       'H is letter 7, and 7 + 3 = 10, which is K\n'
       'So HELLO → KHOOR. To decode, subtract 3.\n'
       'Clock check: 10 + 5 = 15, and 15 mod 12 = 3.',
  'myth': 'Myth: encryption is unbreakable. Fact: it is only as strong as the maths behind it, which is why '
          'we need new maths.',
  'q': 'Real locks use the same idea with enormous numbers instead of a shift of 3. Today’s public-key locks '
       '(RSA and ECC) rely on problems a normal computer cannot solve quickly. A large quantum computer '
       'could, so the next levels show how, and what replaces them. The tools you will need: remainders and '
       'repeating patterns (Level 2), waves and probability (Level 3).',
  'recap': 'Nothing yet. This is where your journey begins.',
  'sl': [[0, 25, 0, 'Shift']],
  'sym': ['k: the shift (the key)',
          'mod: wrap around after the end (26 letters, 12 hours)',
          'P, C: plain text and cipher text'],
  't': 'Start Here: The Fundamentals',
  'tag': 'Before we begin',
  'x': [['Primes, in plain words',
         'A prime number (2, 3, 5, 7, 11…) can only be divided by 1 and itself. Every number is a product of '
         'primes: 15 = 3 × 5. Splitting a number into its primes is called factoring. Multiplying two primes '
         'is easy; factoring the result back is very hard when the numbers are huge. That one-way street is '
         'what today’s locks are built on.'],
        ['Two tools: mod and gcd',
         '“mod 12” means wrap around like a clock: 10 o’clock + 5 hours = 3, so 15 mod 12 = 3. “gcd” is the '
         'biggest number that divides both numbers: gcd(48, 15) = 3.']]},
 {'ana': 'A public postbox: anyone can drop a letter in, but only the owner has the key to open it. The '
         'postbox is the public key, the key is private.',
  'eli': 'A postbox with a slot: anyone can post a letter, but only the owner has the key to open it.',
  'gp': 'Find the message m whose locked value c = m³ mod 15 equals 13.',
  'intro': 'Cryptography turns a readable message into scrambled text that only the right person can read. '
           'Almost everything you do online depends on it.',
  'look': 'Each dot is one message m (x-axis, 0 to 14) and its locked value c (y-axis, 0 to 14), computed as '
          'c = m³ mod 15. The scattered look is the point: the pattern is hard to guess. N = 15 is a toy and '
          'is not secure.',
  'm': 'Toy RSA: p = 3, q = 5, N = 15, e = 3, d = 3\n'
       'Lock: c = m³ mod 15. For m = 7: 7³ = 343, and 343 mod 15 = 13\n'
       'Unlock: 13³ = 2197, and 2197 mod 15 = 7 ✓\n'
       'Schematic: C = E(K_pub, P) and P = D(K_priv, C)',
  'myth': 'Myth: a public key lets anyone read your messages. Fact: it only lets anyone lock; only the '
          'private key opens.',
  'pc': [['(a) Split n = 3233 into two primes. (b) Alice’s public stone is (7,6). Use the hop list: what is '
          'her secret k?',
          '3233 = 61 × 53, and (7,6) is hop k = 9. Real curves have about 10⁷⁷ stones, so you could never '
          'list them all.']],
  'q': 'Today’s public-key locks (RSA and ECC) are safe because a normal computer would need impossibly long '
       'to undo them. A large quantum computer running Shor’s algorithm could. Attackers can store encrypted '
       'data now and unlock it later, which is why we move early. Post-quantum cryptography is new maths '
       'that runs on ordinary computers and resists quantum attacks.',
  'recap': 'This is where we begin. No earlier levels.',
  'sl': [[0, 14, 0, 'Message m']],
  'sym': ['m: message number',
          'c: ciphertext (locked value)',
          'e = 3: public exponent',
          'N = 15: public modulus (3 × 5)'],
  't': 'Locks & Keys',
  'tag': 'The old lock',
  'x': [['RSA by hand: mixing paint',
         'Think of RSA as mixing paint: multiplying two secret primes is easy, un-mixing the colour back '
         'into them is very hard.\n'
         'Pick primes p = 3 and q = 11. Then n = 33 and φ = (p−1)(q−1) = 20.\n'
         'Public e = 3. Private d = 7, because 3 × 7 = 21, which is 1 mod 20.\n'
         'Lock message 4: 4³ mod 33 = 31. Unlock: 31⁷ mod 33 = 4 ✔\n'
         'Rule: c = mᵉ mod n and m = cᵈ mod n. Real n has 2048 bits or more, and real systems add random '
         'padding.'],
        ['ECC by hand: hopping in a secret garden',
         'From a start stone you hop k times. Everyone sees where you landed, but not how many hops you '
         'took.\n'
         'Curve: y² = x³ + 2x + 2 (mod 17). Start stone G = (5,1). “Adding” points follows a fixed geometric '
         'rule, and kG means k hops.\n'
         'Key agreement: Alice picks a and shows aG. Bob picks b and shows bG. Both compute abG; a spy sees '
         'only aG and bG.\n'
         'Hops: 1→(5,1), 2→(6,3), 3→(10,6), 4→(3,1), 5→(9,16), 6→(16,13), 7→(0,6), 8→(13,7), 9→(7,6), '
         '10→(7,11).\n'
         'For similar strength against ordinary computers: 256-bit ECC ≈ 3072-bit RSA.']]},
 {'ana': 'A ball on a 15-slot clock. Each hop multiplies its position by 7 and wraps around. It visits 1, 7, '
         '4, 13 and lands back on 1. The loop length is the period.',
  'eli': 'Skip-count around a clock. You eventually land where you began, and the number of jumps it takes '
         'is the period.',
  'gp': 'Find a base a whose wheel returns to 1 after exactly 4 hops.',
  'intro': 'Some calculations wrap around, like hours on a clock. Repeated multiplication on a clock always '
           'ends up repeating.',
  'look': 'The 15 dots are the clock positions 0 to 14. The gold ball hops: multiply by a, then wrap. Teal '
          'dots are the positions it visits. The text shows the repeat length r.',
  'm': '7⁰ = 1\n'
       '7¹ = 7\n'
       '7² = 49 → 49 mod 15 = 4\n'
       '7³ = 343 → 343 mod 15 = 13\n'
       '7⁴ = 2401 → 2401 mod 15 = 1\n'
       'Back to 1, so r = 4.',
  'myth': 'Myth: every base eventually returns to 1. Fact: only bases that share no factor with 15 do. Try '
          '3, 5, 6 and 10.',
  'q': 'That repeat length, the period r, is the secret Shor’s algorithm hunts for. Finding r on a big '
       'number is hopeless for classical computers, but it is exactly what a quantum computer is good at.',
  'recap': 'Level 1: the old locks rely on hard number problems. Here is the pattern that breaks them.',
  'sl': [[2, 14, 2, 'Base a']],
  'sym': ['a: base (the multiplier)',
          'N = 15: the clock size',
          'k: number of hops',
          'r: period, the smallest k with aᵏ mod 15 = 1'],
  't': 'Clock Arithmetic & the Period',
  'tag': 'The hidden pattern',
  'x': [['Why this pattern is the whole attack',
         'RSA rests on integer factorisation; ECC rests on the elliptic-curve discrete logarithm. Both can '
         'be turned into a hunt for a hidden repeating pattern, like the one on this wheel. Finding that '
         'pattern is exactly what Shor’s quantum algorithm does (Level 4).']]},
 {'ana': 'Noise-cancelling headphones: two waves meet, and where a crest hits a trough they cancel. Where '
         'crests meet, they grow.',
  'eli': 'Two ripples in a pond that meet: crests add, and a crest meeting a trough cancels out.',
  'gp': 'Make the sum wave go flat: slide wave 2 until it exactly cancels wave 1.',
  'intro': 'Two ideas power quantum computing: waves that add up or cancel, and qubits that carry '
           'probabilities.',
  'look': 'Teal and purple are two waves (x: time, y: height). Gold is their sum. Aligned waves double; '
          'opposite waves cancel to a flat line.',
  'm': 'α = 0.6, β = 0.8\n'
       'Probabilities: 0.6² = 0.36, 0.8² = 0.64\n'
       '0.36 + 0.64 = 1\n'
       'A pattern repeating every 4 of 16 samples gives peaks at 0, 4, 8, 12.',
  'myth': 'Myth: adding waves always makes them bigger. Fact: a crest plus a trough cancels, and this is how '
          'quantum computers remove wrong answers.',
  'pc': [['The H move turns |0⟩ into (|0⟩+|1⟩)/√2 and |1⟩ into (|0⟩−|1⟩)/√2. Start at |0⟩ and apply H twice. '
          'Which answer cancels out?',
          'You end at |0⟩. The |1⟩ parts cancel.']],
  'q': 'A qubit holds two amplitudes, α and β. Squaring their size gives the chance of measuring 0 or 1. '
       'Quantum algorithms steer amplitudes so wrong answers cancel and right ones grow, a process called '
       'interference. A Fourier transform turns a repeat into sharp peaks. A qubit does not “try everything '
       'and read all answers”.',
  'recap': 'Level 2: the period is a repeating pattern. Waves are how we spot repeating patterns.',
  'sl': [[0, 100, 10, 'Phase of wave 2']],
  'sym': ['A: amplitude (wave height)',
          'f: frequency (waves per second)',
          'φ: phase (where the wave starts)',
          'α, β: qubit amplitudes; |α|² is a probability'],
  't': 'Waves & Qubits',
  'tag': 'The quantum toolkit',
  'x': [['Bits vs qubits',
         'A normal bit is a light switch: on or off. A qubit is like a wave that carries some “on” and some '
         '“off” together. A quantum algorithm is a choreography that makes wrong answers cancel and useful '
         'ones grow, like noise-cancelling headphones.'],
        ['The qubit in numbers',
         'A qubit is written a|0⟩ + b|1⟩ with |a|² + |b|² = 1. You see 0 with chance |a|² and 1 with chance '
         '|b|². (|0⟩ is just a label for “the answer 0”.)\n'
         'Example: a = b = 1/√2 gives 50% / 50%.\n'
         'n qubits need 2ⁿ such numbers: 10 qubits need 1024.'],
        ['Expert words, explained',
         'Superposition: several amplitudes at once.\n'
         'Entanglement: qubits whose results are linked and cannot be described separately.\n'
         'Interference: amplitudes adding or cancelling.\n'
         'Measurement: gives one result and destroys the rest.\n'
         'Myth: a quantum computer does NOT simply try all answers and read the right one. It is faster only '
         'for problems with special structure, such as a hidden repeating pattern.']]},
 {'ana': 'Finding a drum’s beat. Listen to a long rhythm, find how often it repeats, and the beat reveals '
         'the pattern. Remember: PICK, PERIOD, PEAKS, PRIMES.',
  'eli': 'You listen to a drum, tap out the beat, and the beat tells you the secret.',
  'gp': 'Measure a bin that reveals the period and recovers the factors of 15.',
  'intro': 'Now we combine everything to factor a number, the very thing RSA hopes is impossible.',
  'look': 'x-axis: the 16 Fourier bins c. y-axis: probability. Only bins 0, 4, 8 and 12 can be measured (25% '
          'each). The gold bar is the bin you measured. This is simulated on an ordinary computer.',
  'm': 'a = 7, N = 15, r = 4\n'
       '7^(4/2) = 49\n'
       'gcd(49−1, 15) = gcd(48, 15) = 3\n'
       'gcd(49+1, 15) = gcd(50, 15) = 5\n'
       'So 15 = 3 × 5. Peak c = 8 gives r = 2, but 7² mod 15 = 4, not 1, so we retry.',
  'myth': 'Myth: a quantum computer tries every answer and picks the right one. Fact: it makes wrong answers '
          'cancel so that useful peaks remain.',
  'pc': [['Find r for 2ˣ mod 21, then compute gcd(2^(r/2) − 1, 21) and gcd(2^(r/2) + 1, 21).',
          '2ˣ mod 21 runs 1, 2, 4, 8, 16, 11, then 1 again, so r = 6. gcd(7, 21) = 7 and gcd(9, 21) = 3, so '
          '21 = 7 × 3.']],
  'q': 'The quantum step (simulated here, since your browser is a normal computer) builds all inputs at '
       'once, computes 7ˣ mod 15, then uses the quantum Fourier transform so that only peaks tied to r '
       'survive. Measuring a peak c gives c/16 = 1/4, so r = 4. Ordinary classical gcd steps finish the job.',
  'recap': 'Level 2 gave us the period. Level 3 gave us interference and Fourier peaks.',
  'sl': [[0, 15, 0, 'Measured bin c']],
  'sym': ['N = 15: the number to factor',
          'a = 7: the chosen base',
          'r: the period',
          'Q = 16: number of bins',
          'c: the measured bin'],
  't': 'Shor’s Algorithm',
  'tag': 'Breaking the old lock',
  'x': [['The QFT: finding the beat',
         'You hear a drum pattern and want to know how often it repeats. A music app turns sound over time '
         'into a few clear frequencies. The Quantum Fourier Transform (QFT) does this for the rhythm hidden '
         'in qubits.'],
        ['Shor’s four steps',
         '1. Superpose all inputs x.\n'
         '2. Compute aˣ mod N into a second register, which entangles the two.\n'
         '3. Apply the QFT to the first register, so interference leaves peaks near multiples of Q/r.\n'
         '4. Measure, then use ordinary maths (continued fractions) to get r.\n'
         'It works when r is even and a^(r/2) is not −1 mod N; otherwise pick another a.'],
        ['Expert detail',
         'QFT|x⟩ = (1/√Q) Σₖ e^(2πi·x·k/Q) |k⟩. An exact QFT on n qubits needs about n²/2 gates. You cannot '
         'read the whole spectrum, only one sample per run. ECC falls to the discrete-log version of '
         'Shor.']]},
 {'ana': 'Graph paper drawn from two arrows. Every whole-number combination of the arrows lands on a dot. '
         'Pick the dot nearest the origin, or nearest a target. Easy with two arrows.',
  'eli': 'Graph paper made from two arrows. The challenge is to find the dot closest to the middle.',
  'gp': 'Find the shortest non-zero vector: choose i and j so the point is as close to the centre as '
        'possible.',
  'intro': 'Shor breaks locks built on factoring. We need a different hard problem that quantum computers '
           'have no known shortcut for.',
  'look': 'Dots are all points i·u + j·w. The x and y axes are ordinary coordinates. The teal line is your '
          'chosen vector and the gold ring marks its end point.',
  'm': 'u = (2,1), w = (−1,3)\n'
       '|det| = 2×3 − (−1)(1) = 7 (area of one cell)\n'
       'Length of u = √(2²+1²) = √5 ≈ 2.24',
  'myth': 'Myth: just check all the dots. Fact: in 2D that works; in hundreds of dimensions there are more '
          'candidates than atoms in the universe.',
  'pc': [['You may only step by (5,3) or (7,4), forwards or backwards. Find whole numbers a and b so that '
          'a(5,3) + b(7,4) = (1,0).',
          'a = −4 and b = 3: −4(5,3) + 3(7,4) = (−20+21, −12+12) = (1,0). Notice the tiny step (1,0) was '
          'hidden inside two long arrows. That is a bad basis hiding a good one.']],
  'q': 'In 2D you just look. In hundreds of dimensions with a messy choice of arrows, finding the shortest '
       'or closest dot is believed to be hard for classical and quantum computers alike. This is the base of '
       'ML-KEM, the new standard.',
  'recap': 'Level 4: Shor wins by finding a hidden period. Lattices have no such period to find.',
  'sl': [[-4, 4, 0, 'i (copies of u)'], [-4, 4, 0, 'j (copies of w)']],
  'sym': ['u = (2,1), w = (−1,3): the basis arrows',
          'i, j: whole-number multipliers',
          '‖v‖: length of vector v',
          'det = 7: area of one cell'],
  't': 'Lattices',
  'tag': 'The new lock begins',
  'x': [['The orchard',
         'An endless orchard of trees planted in a grid. You stand at one tree: which other tree is closest? '
         'Easy if you are given neat row directions. Hard if you get only long, slanted directions and the '
         'orchard has hundreds of dimensions.'],
        ['The maths',
         'A lattice is all points a·b₁ + b·b₂ with whole numbers a and b. The Shortest Vector Problem (SVP) '
         'asks for the shortest non-zero one. The length of (x, y) is √(x² + y²). For our arrows the '
         'shortest is (2,1), length √5 ≈ 2.24.'],
        ['What experts say',
         'No efficient classical or quantum algorithm is known for SVP, or for the close approximations '
         'cryptography relies on, in high dimensions. The QFT finds periods, but no one knows how to turn '
         'that into a short vector here.']]},
 {'ana': 'A crooked ruler. Without wobble you could read the secret straight off. Add a small random wobble '
         'to every reading and the secret hides in the noise.',
  'eli': 'Measuring with a wobbly ruler: every reading is slightly off, so the secret cannot be read '
         'directly.',
  'gp': 'Crack the toy lock: find the secret (s₁, s₂) with the smallest total error.',
  'intro': 'Lattice hardness becomes a practical lock by adding tiny deliberate mistakes to a secret.',
  'look': 'Four bars, one per noisy equation (x: equation, y: how far your guess is from the data, wrapping '
          'at 17). Shorter bars mean a better guess. The total is a fit score, not a probability.',
  'm': 'q = 17, secret s = (3,5), row a = (4,7)\n'
       '4×3 + 7×5 = 47, 47 mod 17 = 13\n'
       'Add error e = +1 → b = 14\n'
       'You see (a, 14), not 13, so the secret stays hidden.',
  'myth': 'Myth: adding errors makes the lock sloppy. Fact: the small errors are exactly what hides the '
          'secret.',
  'pc': [['A friend picks a secret s from 1 to 9 and tells you 7×s + e (mod 17), where e is −1, 0 or +1. '
          'Find s from one clue, then from three clues using new multipliers. Now let e be anything from −8 '
          'to 8. What happens?',
          'With small noise, each new clue rules out more candidates until one s is left. With −8 to 8, '
          'every value is possible, so you learn nothing. Noise must be big enough to hide the secret, yet '
          'small enough to decrypt.']],
  'q': 'This is Learning With Errors (LWE). Real standards use module-LWE: ML-KEM (FIPS 203) shares keys, '
       'ML-DSA (FIPS 204) and SLH-DSA (FIPS 205) sign. All run on normal devices. They are believed hard, '
       'not proven, so researchers keep testing them.',
  'recap': 'Level 5: lattices are hard to search in high dimensions.',
  'sl': [[0, 16, 0, 'Guess s₁'], [0, 16, 0, 'Guess s₂']],
  'sym': ['q = 17: the clock size',
          's = (s₁, s₂): the secret',
          'a: a public row of numbers',
          'e: a small error',
          'b = a·s + e mod q'],
  't': 'Learning With Errors',
  'tag': 'The new lock',
  'x': [['Noise: smudged recipes',
         'A recipe book where every measurement is slightly smudged. One smudge is harmless, but when you '
         'combine pages to work backwards, the smudges pile up and you get nonsense.'],
        ['Noise on a clock of size 17',
         'Find the secret (s₁, s₂). Clean: 2s₁ + s₂ = 7 and s₁ + 3s₂ = 11 give (2, 3). School algebra wins.\n'
         'Nudge the answers by just 1: 2s₁ + s₂ = 8 and s₁ + 3s₂ = 10 give (13, 16). Completely wrong!\n'
         'This is Learning With Errors (LWE): b = A·s + e (mod q), with e small. Recovering s means finding '
         'the lattice point nearest to b (“bounded distance decoding”). LWE comes with reductions: breaking '
         'random instances would solve hard worst-case lattice problems.'],
        ['Why lattices resist attack',
         'Searching for one spot in a fog-covered mountain range with hundreds of directions: no map and no '
         'repeating pattern. Trying every secret is astronomically slow. Smarter attackers use “lattice '
         'reduction” (LLL, BKZ, sieving) to tidy bad directions into good ones. Sieving in block size β '
         'costs about 2^(0.292β) classically and 2^(0.265β) quantumly; at β = 400 that is roughly 2¹¹⁷ vs '
         '2¹⁰⁶ (rough estimates of the core step).\n'
         'Quantum computers shave the exponent only slightly; there is no Shor-like collapse. This is strong '
         'evidence from decades of study, not a proof.']]},
 {'ana': 'Agreeing on a secret password in public. Alice publishes a foggy padlock. Bob locks a random '
         'secret inside and adds more fog. Only Alice knows enough to see through it.',
  'eli': 'Alice sends out a foggy padlock. Bob puts a random secret inside and adds extra fog. The fog is '
         'small enough that Alice, who knows her private trick, still sees through it, but nobody else can.',
  'gp': 'Send m = 0 with r = 2, noise 0 on u and +1 on v, then watch where Alice’s result lands.',
  'intro': 'Now we combine lattices and noise into the real standard, ML-KEM (FIPS 203), formerly called '
           'Kyber. Its job: let two strangers agree on a secret password in public.',
  'look': 'The circle is a clock with 97 positions. Alice’s result d = v − 5·u (mod 97) lands on it. Near 0 '
          'means bit 0 (teal zone); near 48 means bit 1 (purple zone). Small noise nudges the dot a little '
          'but not out of its zone.',
  'm': 'Toy version, q = 97. A bit m is sent as 0 or 48 (half of q).\n'
       'Keys: secret s = 5, public a = 23, t = a·s + 1 = 19 (the +1 is noise).\n'
       'Bob sends m = 1 with r = 3, noise +1 on u and −1 on v:\n'
       'u = a·r + 1 = 70\n'
       'v = t·r − 1 + 48 = 104, and 104 mod 97 = 7\n'
       'Alice: v − s·u = 7 − 350 = −343, and −343 mod 97 = 45\n'
       '45 is near 48, not near 0, so m = 1 ✔\n'
       'Total noise is only −3, too small to flip the answer. (This toy is NOT secure.)',
  'myth': 'Myth: ML-KEM is proven unbreakable. Fact: it is believed hard after years of study, but not '
          'proven.',
  'pc': [['Try m = 1 with r = 3, noise +1 on u and −1 on v. What does Alice get?',
          'd = 45, which is near 48, so she reads 1. With m = 0, r = 2, noise 0 on u and +1 on v you get u = '
          '46, v = 39 and d = 3, near 0, so she reads 0.']],
  'q': 'Real ML-KEM swaps single numbers for polynomials of 256 coefficients with q = 3329, arranged in a '
       'k×k grid (Module-LWE): t = As + e; u = Aᵀr + e₁; v = tᵀr + e₂ + encode(m); Alice decodes from v − '
       'sᵀu. Notice there is no quantum computer anywhere: it runs on ordinary phones and laptops. Quantum '
       'computers are only the attacker it was designed to resist. Believed hard, not proven.',
  'ql': 'How it really works',
  'recap': 'Level 6: noise hides a secret inside a lattice problem. ML-KEM is built from exactly that.',
  'sl': [[0, 9, 0, 'Bob’s random r'],
         [-2, 2, 0, 'Noise on u'],
         [-2, 2, 0, 'Noise on v'],
         [0, 1, 0, 'Message bit m']],
  'sym': ['q = 97: clock size in this toy',
          's = 5: Alice’s secret',
          'a = 23, t = 19: Alice’s public key',
          'r: Bob’s random number',
          'u, v: what Bob sends',
          'd = v − s·u: what Alice reads'],
  't': 'ML-KEM (Kyber): The New Lock',
  'tag': 'Everything together',
  'x': [['KEM, in plain words',
         'A Key Encapsulation Mechanism (KEM) does not send your message. It creates a fresh shared secret '
         'key (32 bytes) that both sides know. A fast cipher such as AES then uses that key to encrypt '
         'everything else. ML-KEM is the standard KEM, FIPS 203.'],
        ['The three sizes',
         'ML-KEM-512 (k = 2): public key 800 bytes, ciphertext 768, strength like AES-128\n'
         'ML-KEM-768 (k = 3): public key 1184 bytes, ciphertext 1088, like AES-192\n'
         'ML-KEM-1024 (k = 4): public key 1568 bytes, ciphertext 1568, like AES-256'],
        ['Safety checks',
         'A Fujisaki–Okamoto check blocks tampered ciphertexts. Decryption can fail in theory, but the '
         'chance is negligibly small.']]},
 {'ana': 'Send a secret key written on soap bubbles. Anyone who touches one changes it, so you know someone '
         'was there.',
  'eli': 'You write a secret on a soap bubble. If anyone touches it, it wobbles, and you can tell someone '
         'was there.',
  'gp': 'Switch the spy on and catch her: find a run where the kept rounds show errors.',
  'intro': 'There is a second way to use quantum physics for secrecy, and it is easy to confuse with '
           'post-quantum cryptography. Here we separate them.',
  'look': 'Each column is one photon round. Rows: Alice’s bit and basis (+ or ×), Bob’s basis, Bob’s result, '
          'and whether it matches. Only rounds where the bases match are kept. A red ✗ in a kept round means '
          'someone disturbed the photon.',
  'm': 'BB84: each photon is sent in basis + or ×. Bob guesses a basis. Keep only rounds where their bases '
       'match.\n'
       'If Eve intercepts and resends, she guesses the basis wrong half the time, and then Bob errs half the '
       'time: ½ × ½ = 25% errors.\n'
       'Chance she slips past 20 checked bits: (¾)²⁰ ≈ 0.3%.',
  'myth': 'Myth: QKD is the same as post-quantum cryptography. Fact: QKD uses physics and special hardware; '
          'PQC uses maths on ordinary computers.',
  'pc': [['Play it with coins (3 players). Each round Alice flips two coins: a bit (0/1) and a basis (+/×), '
          'and writes them secretly. Bob flips for his basis. Without Eve: if the bases match Bob copies '
          'Alice’s bit, otherwise he flips for a bit. With Eve: Eve does this to Alice first, then Bob does '
          'it to Eve’s bit and basis. After 16 rounds, compare Alice and Bob only where THEIR bases match. '
          'What does a mismatch mean?',
          'A mismatch means Eve was there. Without Eve there are zero mismatches; with Eve about a quarter '
          'of the kept rounds mismatch.']],
  'q': 'Quantum Key Distribution (QKD) uses physics, not maths, to share a key. Its security comes from '
       'measurement disturbance (measuring a quantum state changes it) and the no-cloning theorem (an '
       'unknown quantum state cannot be copied). It needs special hardware (fibre or satellite optical '
       'links) and an authenticated classical channel, and real devices can leak through side channels. QKD '
       'is NOT post-quantum cryptography.',
  'recap': 'Level 7: post-quantum locks protect keys with hard maths on ordinary computers. QKD does a '
           'similar job with physics.',
  'sl': [[0, 1, 0, 'Spy Eve (0 off, 1 on)'], [8, 30, 16, 'Rounds']],
  'sym': ['+ and ×: the two ways to measure a photon',
          'basis: the way chosen for one round',
          'Eve: the spy',
          'error rate: mismatches among kept rounds'],
  't': 'Quantum Cryptography (QKD)',
  'tag': 'The other quantum lock',
  'x': [['QKD vs PQC',
         'Protects with: QKD uses physics; PQC uses hard maths.\n'
         'Hardware: QKD needs fibre or satellite optical links; PQC runs on ordinary computers.\n'
         'Job: QKD shares keys; PQC shares keys and signs.'],
        ['Where things stand',
         'As of mid-2026 no known machine can break RSA-2048. NIST finalised ML-KEM (FIPS 203), ML-DSA (FIPS '
         '204, signatures) and SLH-DSA (FIPS 205) in 2024, and picked HQC as a backup KEM in 2025.']]}]
