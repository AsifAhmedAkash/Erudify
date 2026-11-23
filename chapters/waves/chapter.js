/* CHAPTER: Waves (Physics P1). Topics, then simulations. */
registerChapter('waves',{g:'Physics (P1)',t:'Waves and the particle nature of light',n:'Waves',T:
[
{id:'3A1-wave-basics',code:'3A.1',t:'Wave basics',s:3,sim:'wave',ex:['A sound wave has frequency 250 Hz and speed 340 m/s. Find its period and wavelength.',['Period: T = 1/f = 1/250 = <b>0.0040 s</b>', 'Rearrange v = fλ for λ: λ = v/f', 'λ = 340/250 = <b>1.36 m</b>']],
body:`<p>A wave <mark>transfers energy by oscillations without any net movement of matter</mark>. A <b>mechanical</b> wave needs a medium; an <b>electromagnetic</b> wave does not.</p>
${D('Amplitude (A)','the maximum displacement from the equilibrium position (m).')}${D('Wavelength (λ)','the distance between a point on a wave and the same point on the next cycle (m).')}${D('Frequency (f)','the number of complete cycles per second (Hz).')}${D('Period (T)','the time for one complete oscillation at a point: <mark>T = 1/f</mark>.')}
<p>The wave equation: <mark>v = fλ</mark>. Frequency is set by the source, so when a wave changes medium, v and λ change but f does not.</p>
<p><mark>Exam favourite:</mark> a displacement–<em>distance</em> graph gives you wavelength and amplitude only. A displacement–<em>time</em> graph gives you period and frequency.</p>
<p><b>Pulse-echo:</b> the pulse travels to the boundary and back, so <mark>distance = ½ × v × t</mark>. Shorter pulses give better resolution and less overlap between incident and reflected pulses.</p>`,
simHint:'Change A, f and λ. Watch what changes the speed. Time runs in slow motion.',
quiz:[
['e','Which can be found directly from a displacement–distance graph?',['Frequency','Period','Wavelength','Speed'],2,'The x-axis is distance, so you can read the wavelength. Period and frequency need a time axis.'],
['e','A wave has period 0.020 s. What is its frequency?',['0.020 Hz','20 Hz','50 Hz','500 Hz'],2,'f = 1/T = 1/0.020 = 50 Hz.'],
['m','Sound of frequency 440 Hz travels at 340 m/s. What is its wavelength?',['0.77 m','1.3 m','150 000 m','0.77 mm'],0,'λ = v/f = 340/440 = 0.77 m.'],
['h','An ultrasound echo from tissue returns after 65 μs. The speed of ultrasound in tissue is 1540 m/s. How deep is the boundary?',['10 cm','5.0 cm','2.5 cm','0.10 m, found by 1540 × 65 μs'],1,'The pulse travels there and back: s = ½vt = ½ × 1540 × 65×10⁻⁶ = 0.050 m. Forgetting the ½ gives 10 cm.'],
['h','A string wave has f = 40 Hz and λ = 0.60 m. The frequency is doubled on the same string. What is the new wavelength?',['1.2 m','0.60 m','0.30 m','0.15 m'],2,'Speed depends on the string (unchanged): v = 24 m/s. With f = 80 Hz, λ = 24/80 = 0.30 m.']],
past:[
['June 2026 · Unit 2A · Q1 · 1 mark','A graph shows displacement against distance for a transverse wave. Which of these can be determined directly: frequency, period, velocity or wavelength?','<b>Wavelength.</b> The x-axis is distance, so only the wavelength can be read directly. Period, frequency and velocity all need time.'],
['June 2026 · Unit 2 · Q6 · 1 mark','A transducer on a layer of ice sends an ultrasound pulse that reflects from the bottom. The echo returns after 0.005 s. The speed of sound in ice is 4000 m/s. Give an expression for the thickness.','<b>½ × 4000 × 0.005 (= 10 m).</b> Mark scheme: distance or time must be halved because the pulse travels down and back.'],
['Jan 2026 · Unit 2 · Q18(b) · 3 marks','Hertz produced a standing wave of 5 antinodes over 4.75 m, using radio waves of frequency 157 MHz. Determine the speed of the radio waves.','1. Determine the wavelength: 5 antinodes = 2.5 wavelengths, so λ = 4.75 / 2.5 = 1.90 m (1)<br>2. Use v = fλ (1)<br>3. v = 157×10⁶ × 1.90 = <b>2.98×10⁸ m/s</b> (1)']]},
{id:'3A2-wave-types',code:'3A.2',t:'Transverse and longitudinal waves',s:2,sim:'long',ex:['Successive compressions in a sound wave are 0.25 m apart. The speed of sound is 340 m/s. Find the frequency.',['The distance between successive compressions is one wavelength: λ = 0.25 m', 'f = v/λ = 340/0.25 = <b>1360 Hz</b>']],
body:`${D('Transverse wave','the oscillations are <mark>perpendicular</mark> to the direction of energy transfer. Examples: light, all EM waves, waves on a string, S-waves.')}${D('Longitudinal wave','the oscillations are <mark>parallel</mark> to the direction of energy transfer. Examples: sound, ultrasound, P-waves.')}
<p>A longitudinal wave is a series of <b>compressions</b> (particles squashed together: <mark>maximum pressure and density</mark>) and <b>rarefactions</b> (particles spread out: <mark>minimum pressure and density</mark>). Its wavelength is the distance between successive compressions.</p>
<p><mark>Exam trap:</mark> at the centre of a compression or rarefaction the <em>displacement is zero</em>, because the particles there are only pushed or pulled symmetrically. <mark>Only transverse waves can be polarised.</mark></p>`,
simHint:'Watch the orange particle in each strip: it only oscillates. The pattern moves, the particle does not.',
quiz:[['e','Which of these is a longitudinal wave?',['Light','Sound','Radio','A wave on a string'],1,'Sound: air particles oscillate along the direction the wave travels.'],
['e','A compression compared with a rarefaction has…',['higher pressure, higher density','higher pressure, lower density','lower pressure, higher density','lower pressure, lower density'],0,'Particles are packed closer together, so both pressure and density are higher.'],
['m','Adjacent compressions are 1.7 m apart in a 200 Hz sound wave. What is the speed?',['120 m/s','340 m/s','850 m/s','0.0085 m/s'],1,'The distance between compressions is λ. v = fλ = 200 × 1.7 = 340 m/s.'],
['h','What is the displacement of air particles at the centre of a compression?',['maximum','minimum (maximum negative)','zero','equal to the amplitude'],2,'Particles each side push inwards equally, so there is no net displacement at the centre. Pressure is maximum there.'],
['h','P-waves travel at 8.0 km/s and S-waves at 4.5 km/s. An earthquake is 360 km away. How long between the P and S arrivals?',['35 s','45 s','80 s','125 s'],0,'P: 360/8.0 = 45 s. S: 360/4.5 = 80 s. Gap = 35 s.']],
past:[['June 2026 · Unit 2 · Q3 · 1 mark','A sound wave travels through air. Which row is correct for a compression compared with a rarefaction: pressure and density?','<b>Higher pressure, higher density.</b>'],
['Jan 2026 · Unit 2 · Q10 · 1 mark','In a longitudinal wave: what is the pressure at rarefaction points and the displacement at compression points?','<b>Pressure minimum at rarefactions; displacement zero at compressions.</b>']]},
{id:'3B1-phase-superposition',code:'3B.1',t:'Phase and superposition',s:3,sim:'super',ex:['Two in-phase sources have wavelength 0.30 m. A point P is 0.45 m further from one than the other. What happens at P?',['Phase difference φ = 2π × Δx/λ = 2π × 0.45/0.30 = 3π rad (540°)', '540° − 360° = 180°, so the waves are in antiphase', 'Equal waves cancel: <b>destructive interference</b> (a minimum)']],
body:`${D('Phase difference','how far one wave is ahead of another in its cycle. One cycle = 360° = 2π rad.')}
<p>Phase difference comes from a path difference: <mark>φ = 2π × Δx / λ</mark>. A path difference of one whole wavelength is a phase difference of 2π, which looks identical to zero.</p>
${D('Principle of superposition','when waves meet, the <mark>resultant displacement is the sum of the individual displacements</mark> at every point.')}
<p><mark>In phase</mark> (φ = 0, 2π, …): crests meet crests, so the resultant is largest (constructive). <mark>In antiphase</mark> (φ = π, 3π, …): crests meet troughs, so equal waves cancel (destructive). Waves pass through each other and carry on unchanged.</p>`,
simHint:'The orange wave is the blue wave shifted by φ. The thick line is their sum. Try 0°, 90°, 180°, 360°. The axis labels show the phase every 90° along the wave. Use Pause to freeze it.',
quiz:[['e','Two equal waves meet in antiphase. The resultant amplitude is…',['double','zero','half','unchanged'],1,'Crests meet troughs and the displacements cancel.'],
['e','A path difference of λ/2 is a phase difference of…',['0','π/2','π','2π'],2,'φ = 2π × (λ/2)/λ = π.'],
['m','The path difference is 0.30 m and λ is 0.60 m. What is the phase difference?',['90°','180°','360°','45°'],1,'0.30/0.60 = ½ wavelength, which is 180°.'],
['h','Waves of amplitude 3 cm and 5 cm meet in antiphase. What is the resultant amplitude?',['8 cm','2 cm','0','4 cm'],1,'Displacements add with opposite signs: 5 − 3 = 2 cm. They do not cancel fully because the amplitudes differ.'],
['h','λ = 0.40 m. Which path difference gives constructive interference?',['0.20 m','0.60 m','0.80 m','1.0 m'],2,'It must be a whole number of wavelengths: 0.80 m = 2λ.']],
past:[['June 2026 · Unit 2 · Q4 · 1 mark','Two waves from the same source take different paths and superpose at X with a phase difference of 180°. What is the resultant displacement at X?','<b>A minimum, due to destructive interference.</b>']]},
{id:'3B2-stationary-waves',code:'3B.2',t:'Stationary waves and harmonics',s:3,sim:'stat',ex:['A string of length 0.80 m has tension 36 N and mass per unit length 2.5×10⁻³ kg/m. Find the fundamental frequency and the second harmonic.',['v = √(T/μ) = √(36 / 2.5×10⁻³) = 120 m/s', 'Fundamental: λ = 2L = 1.60 m', 'f₁ = v/λ = 120/1.60 = <b>75 Hz</b>', 'Second harmonic: f₂ = 2f₁ = <b>150 Hz</b>']],
body:`<p><mark>How it forms:</mark> a wave travels along a string, reflects at the fixed end, and the incident and reflected waves (same frequency, same amplitude, opposite directions) superpose.</p>
${D('Node','a point of <mark>zero amplitude</mark>: the two waves are always in antiphase (phase difference π) so they cancel.')}${D('Antinode','a point of <mark>maximum amplitude</mark>: the waves are always in phase and reinforce.')}
<p>Adjacent nodes are <mark>λ/2</mark> apart. Points between two nodes oscillate in phase; points in neighbouring loops are in antiphase. <mark>No net energy is transferred</mark> along the string.</p>
${D('Harmonic','one of the stationary wave patterns a system can support. Frequencies are <mark>whole-number multiples of the fundamental</mark>: f<sub>n</sub> = n f₁, where f₁ = v / 2L.')}
<p><b>Why harmonics matter:</b> a string or pipe can only resonate at these frequencies. They set the note an instrument plays, and the mix of harmonics gives its tone. For a string, <mark>v = √(T/μ)</mark> so f₁ = (1/2L)√(T/μ).</p>
<p>Pipe closed at one end: node at the closed end, antinode at the open end, so L = λ/4, 3λ/4, …</p>`,
simHint:'Blue goes right, orange goes left, the thick line is their sum. The nodes never move. Raise n to see more nodes.',
quiz:[['e','What is the amplitude at a node?',['maximum','zero','half the maximum','it varies'],1,'The two waves are in antiphase there and always cancel.'],
['e','What is the distance between adjacent nodes?',['λ/4','λ/2','λ','2λ'],1,'Adjacent nodes are half a wavelength apart.'],
['m','A string of length 1.2 m vibrates at its fundamental with v = 60 m/s. What is f₁?',['25 Hz','50 Hz','72 Hz','100 Hz'],0,'λ = 2L = 2.4 m, f₁ = 60/2.4 = 25 Hz.'],
['h','The tension in a string is quadrupled. What happens to its fundamental frequency?',['×2','×4','×½','×16'],0,'v ∝ √T, so v doubles, and f₁ = v/2L doubles.'],
['h','A 1.5 m string carries waves at 90 m/s. What is the frequency of the third harmonic?',['30 Hz','60 Hz','90 Hz','270 Hz'],2,'f₁ = 90/(2×1.5) = 30 Hz, so f₃ = 90 Hz.']],
past:[['June 2026 · Unit 2A · Q8 · 1 mark','A column of air 0.2 m long (one node, one antinode) resonates. It is lengthened until the next sound is heard. What is the new length?','<b>0.6 m.</b> The next resonance is 3λ/4, three times the first length (λ/4 = 0.2 m).'],
['Jan 2026 · Unit 2 · Q18(a) · 3 marks','Radio waves directed at a metal plate formed a standing wave with antinodes. Explain how the antinodes were formed.','The wave reflects from the metal plate (1). Incident and reflected waves superpose (1). Antinodes form where they meet in phase, at constructive interference (1).'],
['June 2026 · Unit 2A · Q12 · 5 marks','A cello string is 69 cm long, with mass 1.17 g. It vibrates at 220 Hz with one antinode at the centre. Deduce whether the tension is below 200 N.','λ = 2L = 1.38 m (1); v = fλ = 220 × 1.38 = 304 m/s (1); μ = 1.17×10⁻³ / 0.69 = 1.70×10⁻³ kg/m (1); T = μv² (1) = 1.70×10⁻³ × 304² = <b>156 N</b>, which is less than 200 N (1).']]},
{id:'3B3-huygens-principle',code:'3B.3',t:'Huygens’ principle',s:1,sim:'hug',ex:['Water waves travel at 0.50 m/s. A plane wavefront is at position A. Describe the wavefront 0.20 s later.',['Each point on A emits wavelets with radius r = vt = 0.50 × 0.20 = 0.10 m', 'Draw circles of radius 0.10 m from points along A', 'The new wavefront is the <b>tangent (envelope)</b> to these circles, 0.10 m ahead of A and parallel to it.']],
body:`${D('Huygens’ principle','every point on a wavefront acts as a <mark>source of secondary wavelets</mark>. These spread out at the wave speed. After a time t, the new wavefront is the <mark>envelope</mark> (the common tangent) of the wavelets.')}
<p>A wavefront is a line joining points of the same phase. Huygens’ construction predicts how a wavefront moves on, and is used to explain reflection, refraction and <mark>diffraction</mark>: at a gap, wavelets near the edges have no neighbours to build a straight front, so the edge bends.</p>`,
simHint:'Orange circles are the wavelets from each point on the blue wavefront. The bold blue line is the new wavefront. Switch between a plane and a circular wave.',
quiz:[['e','In Huygens’ construction each point on a wavefront is treated as…',['a node','a source of secondary wavelets','a point of zero phase','a reflecting surface'],1,'Each point emits wavelets that spread at the wave speed.'],
['e','The new wavefront is found by drawing…',['the envelope (tangent) of the wavelets','a line through the sources','the longest wavelet','a ray at 45°'],0,'The new wavefront is the common tangent to all the wavelets.'],
['m','A plane sound wave travels at 340 m/s. How large is each wavelet radius after 0.010 s?',['0.34 m','3.4 m','34 m','3.4 cm'],1,'r = vt = 340 × 0.010 = 3.4 m.'],
['h','Why does a gap about one wavelength wide spread waves widely?',['Waves cannot pass through','Only one effective wavelet source acts, so a semicircular wavefront forms','The speed increases','The frequency decreases'],1,'With a tiny gap there is just one source of wavelets, so a circular wavefront is made.'],
['h','Why do waves through a wide gap bend only at the edges?',['Edge wavelets have no neighbours to make a straight front, so the tangent curves there','The middle wavelets are stronger','The edge slows down','Frequency changes at the edge'],0,'In the middle the wavelets’ envelope is a straight line. Near the edges there are fewer wavelets, so the front curves.']],
past:[['June 2026 · Unit 2A · Q18(b) · 2 marks','Describe how Huygens’ construction can be used to predict the shape of diffracted wavefronts from the single slit.','Each point on a wavefront is treated as a (new) source of wavelets (1). These interfere or superpose to produce a (circular) wavefront (1).']]},
{id:'3B3-diffraction-grating',code:'3B.3'
,t:'Diffraction and the diffraction grating',s:3,sim:'huy',sim2:'gwork',sim3:'grating',ex:['A grating has 600 lines per mm. Light of wavelength 520 nm is shone on it. Find the first order angle and the total number of dots.',['d = 1/600 000 = 1.67×10⁻⁶ m', 'First order: sin θ = λ/d = 520×10⁻⁹ / 1.67×10⁻⁶ = 0.312, so θ = <b>18.2°</b>', 'Maximum order: n = d/λ = 3.2, so 3 (round down)', 'Dots = 2 × 3 + 1 = <b>7</b>']],hint2:'Each slit sends out waves. The blue ticks are crests from each slit. Slide θ: when the path difference between neighbouring slits is a whole number of wavelengths, the crests line up and add up.',hint3:'Grating: change the lines per mm and the wavelength. Spots appear only where sin θ ≤ 1.',
body:`${D('Diffraction','the spreading of a wave as it passes through a gap or around an obstacle. It is most noticeable when the gap is about one wavelength wide.')}
<p><mark>Huygens’ construction:</mark> every point on a wavefront acts as a new source of wavelets. These interfere to give the next wavefront.</p>
<p><b>How a grating works:</b> each of the many slits diffracts the light into a wavefront (Huygens). Straight ahead, every slit’s wave is in phase: the central maximum. At an angle θ, waves from neighbouring slits have a path difference d sin θ. If this is a whole number of wavelengths, <mark>all the slits reinforce</mark> and you get a bright order. At any other angle, with so many slits, the waves from different slits cancel almost completely. That is why the dots are sharp, and why more lines make them narrower and brighter.</p>
${D('Grating equation','<mark>nλ = d sin θ</mark>, where d = 1 / (lines per metre) and n is the order.')}
<p>The highest order possible comes from sin θ = 1: <mark>n(max) = d / λ, rounded down</mark>. The total number of dots is 2n(max) + 1, counting the central one.</p>
<p><mark>White light</mark> gives a white central maximum with a spectrum on each side. Red diffracts the most because it has the longest wavelength.</p>
${D('Coherent','sources that have a constant phase difference, so they have the same frequency.')}`,
simHint:'Top: a plane wave meets a gap. Every point in the gap acts as a new source (orange wavelets). Make the gap about one wavelength wide and the wave spreads widely; make it much wider and the wave mostly goes straight.',
quiz:[
['e','A grating has 500 lines per mm. What is the slit spacing d?',['2.0×10⁻⁶ m','5.0×10⁻⁴ m','2.0×10⁻³ m','5.0×10⁵ m'],0,'d = 1/N = 1/(5.0×10⁵ lines per m) = 2.0×10⁻⁶ m.'],
['e','Bright dots appear where the path difference between neighbouring slits is…',['half a wavelength','any value','a whole number of wavelengths','zero only'],2,'A whole number of wavelengths means the waves arrive in phase and interfere constructively.'],
['m','Light of 600 nm hits a grating with 400 lines per mm. What is the angle of the first order?',['13.9°','24°','0.24°','76°'],0,'d = 2.5×10⁻⁶ m. sin θ = λ/d = 0.24, so θ = 13.9°.'],
['h','A grating has d = 3.32×10⁻⁶ m. What is the maximum order for 650 nm light?',['6','5','4','11'],1,'n(max) = d/λ = 5.1, so round down to 5. You cannot have 5.1 orders. (11 is the number of dots.)'],
['h','Red laser light is replaced by green laser light, with the same grating. What happens to the dots?',['They move further apart and fewer are seen','They move closer together and more are seen','They stay in the same place','They disappear'],1,'Green has a shorter λ, so sin θ = nλ/d is smaller: the angles shrink, and d/λ is larger, so more orders fit.']],
past:[
['Jan 2026 · Unit 2A · Q19(a) · 4 marks','A grating has 450 lines per mm. The first bright dot X is 0.500 m from the central dot O. The screen is 1.690 m from the grating. Determine the wavelength.','1. tan θ = 0.500 / 1.690, so θ = 16.5° (1)<br>2. d = 1 / 450 000 = 2.22×10⁻⁶ m (1)<br>3. Use nλ = d sin θ with n = 1 (1)<br>4. λ = 2.22×10⁻⁶ × sin 16.5° = <b>6.31×10⁻⁷ m</b> (1)'],
['Jan 2026 · Unit 2A · Q19(c) · 2 marks','The laser is replaced by a parallel beam of white light. Suggest what would not be observed.','Any two of: (there would not be) a series of bright dots; a single wavelength or colour, as white light is a mixture of wavelengths; instead you would see white at the centre; instead you would see spectra either side of the centre.'],
['June 2026 · Unit 2A · Q18(c)(ii)(iii) · 6 marks','Red light (650 nm) gives two first-order maxima at 22.6° to each other. (ii) Show that d is about 3.3×10⁻⁶ m. (iii) Calculate the maximum number of red dots that could be seen.','(ii) θ = 22.6°/2 = 11.3° (1); nλ = d sin θ (1); d = 650×10⁻⁹ / sin 11.3° = 3.32×10⁻⁶ m (1)<br>(iii) Use nλ = d sin θ with θ = 90° (1): n = 3.32×10⁻⁶ / 650×10⁻⁹ = 5.1, so 5 orders each side (1). Total = 5 + 5 + central = <b>11 dots</b> (1).'],
['Jan 2026 · Unit 2 · Q17(b) · 3 marks','Explain why there is a maximum at X, the first order maximum.','The path difference between waves from adjacent slits is one wavelength (1), so the waves are in phase (1), so constructive interference occurs (1).']]},
{id:'3B4-interference',code:'3B.4',t:'Two-source interference',s:3,sim:'interf',sim2:'int2',ex:['Young’s double slit: λ = 550 nm, slit separation 0.30 mm, screen 1.5 m away. Find the fringe spacing.',['x = λD/s', 'x = 550×10⁻⁹ × 1.5 / 0.30×10⁻³', 'x = 2.75×10⁻³ m = <b>2.75 mm</b>']],hint2:'Pick a point P on the screen. Two transverse waves arrive there, one from each slit. The path difference sets their phase difference. Slide P across a bright spot (waves add up) and a dark gap (they cancel). Spots and dark gaps are what the screen shows.',
body:`<p>When waves from <b>two coherent sources</b> overlap, superposition gives a fixed pattern of strong and weak regions. The waves still travel; the pattern stays where it is.</p>
${D('Constructive interference','path difference = <mark>nλ</mark> (whole number). The waves arrive in phase.')}${D('Destructive interference','path difference = <mark>(n + ½)λ</mark>. The waves arrive in antiphase.')}
<p><b>Young’s double slit:</b> fringe spacing <mark>x = λD / s</mark>, where s is the slit separation and D the distance to the screen. Larger λ or D, or smaller s, widens the fringes.</p>
<p><mark>Why coherence matters:</mark> if the phase difference between the sources kept changing, maxima and minima would shift randomly and you would see no steady pattern.</p>`,
simHint:'Two sources make circular waves. Grey lines are where they cancel. Change the separation and wavelength and count the lines of strong waves.',
quiz:[['e','What is needed for a stable interference pattern?',['Coherent sources','Sources of different frequency','Sources of different amplitude only','Longitudinal waves'],0,'A constant phase difference means the pattern does not drift.'],
['e','Dark fringes occur where the path difference is…',['0','a whole number of λ','a half-odd number of λ','2π'],2,'(n + ½)λ gives antiphase and cancellation.'],
['m','λ = 500 nm, s = 0.25 mm, D = 2.0 m. What is the fringe spacing?',['4.0 mm','0.25 mm','1.0 mm','4.0 m'],0,'x = λD/s = 500×10⁻⁹ × 2.0 / 0.25×10⁻³ = 4.0×10⁻³ m.'],
['h','The slit separation is halved. What happens to the fringe spacing?',['halves','doubles','unchanged','quadruples'],1,'x ∝ 1/s, so halving s doubles x.'],
['h','The screen distance is doubled and the wavelength is doubled. The fringe spacing becomes…',['2 times','4 times','unchanged','8 times'],1,'x ∝ λD, so 2 × 2 = 4 times.']],
past:[['June 2026 · Unit 2 · Q4 · 1 mark','Two waves from one source superpose at X with a phase difference of 180°. Describe the resultant displacement.','<b>A minimum, due to destructive interference.</b>'],
['Jan 2026 · Unit 2A · Q19(b) · 3 marks','Explain why a series of bright dots is seen on the screen.','Path difference of nλ (a whole number of wavelengths) (1); so the waves arrive in phase (1); so constructive interference gives a bright dot (1). Between them, waves are out of phase and cancel.']]},
{id:'3C12-refraction-tir',code:'3C.1–2',t:'Refraction and total internal reflection',s:3,sim:'snell',ex:['Light in glass (n = 1.50) meets a glass–air boundary at 50°. Does it escape?',['Critical angle: sin C = 1/n = 1/1.50 = 0.667, so C = 41.8°', 'The angle of incidence 50° is greater than C', '<b>Total internal reflection</b> occurs: the light does not escape.']],
body:`<p>Refraction happens when a wave changes speed at a boundary. <mark>Frequency stays the same; speed and wavelength change.</mark></p>
${D('Refractive index','<mark>n = c / v</mark>, the speed of light in a vacuum divided by the speed in the material.')}${D('Snell’s law','<mark>n₁ sin θ₁ = n₂ sin θ₂</mark>. Angles are measured from the normal.')}
<p>Entering a denser material (higher n), light slows down and bends <mark>towards</mark> the normal. Leaving it, light bends <mark>away</mark>.</p>
${D('Critical angle','the angle of incidence in the denser material for which the angle of refraction is 90°: <mark>sin C = n₂ / n₁</mark>, or sin C = 1/n against air.')}
<p><mark>Total internal reflection needs both:</mark> light travelling from higher n to lower n, <em>and</em> an angle of incidence greater than C. Optical fibres use it.</p>`,
simHint:'Raise n₁ above n₂ and push the angle past the critical angle.',
quiz:[
['e','Light passes from air into glass. It bends…',['towards the normal','away from the normal','not at all','towards the surface'],0,'It slows down, so it bends towards the normal.'],
['e','Light travels at 2.00×10⁸ m/s in glass. What is n? (c = 3.00×10⁸ m/s)',['0.67','1.50','6.0×10¹⁶','2.00'],1,'n = c/v = 3.00/2.00 = 1.50.'],
['m','Air to glass (n = 1.5), incident angle 40°. What is the refracted angle?',['25.4°','60°','26.6°','40°'],0,'sin r = sin 40° / 1.5 = 0.4285, so r = 25.4°.'],
['h','What is the critical angle for glass (n = 1.52) surrounded by water (n = 1.33)?',['41.1°','61.0°','28.9°','49.0°'],1,'sin C = 1.33/1.52 = 0.875, so C = 61.0°. Using 1/n would be the glass–air value (41.1°).'],
['h','Light of wavelength 600 nm in air enters glass of n = 1.5. What is its wavelength in the glass?',['900 nm','600 nm','400 nm','250 nm'],2,'Frequency is constant and v = c/1.5, so λ shrinks by the same factor: 600/1.5 = 400 nm.']],
past:[
['June 2026 · Unit 2 · Q5 · 1 mark','Light meets a glass–water boundary from the glass side. Which row explains total internal reflection: the angle i compared with the critical angle, and n(glass) compared with n(water)?','<b>i greater than the critical angle, and n(glass) greater than n(water).</b> Both conditions are needed.'],
['Jan 2026 · Unit 2 · Q9 · 1 mark','Light travels through a material of n = 1.75 towards a boundary with n = 1.40. Which expression gives the condition for TIR?','<b>θ &gt; sin⁻¹(1.40 / 1.75).</b> TIR needs θ above C where sin C = n₂/n₁.'],
['June 2026 · Unit 2A · Q14(a) · 5 marks','A ray in rubrene (n = 1.72) hits glass (n = 1.52) at 38.5°. (i) Show that the angle of refraction in the glass is about 45°. (ii) Explain, with a calculation, whether the ray is refracted at the glass–air boundary.','(i) 1.72 sin 38.5° = 1.52 sin r (1), so r = 44.7° (1)<br>(ii) C = sin⁻¹(1/1.52) = 41.1° (1). The angle at the glass–air boundary is 44.7°, which is greater than C (1), so total internal reflection takes place and there is no refraction (1).'],
['Jan 2026 · Unit 2A · Q16(b) · 3 marks','Show that the critical angle in plastic surrounded by rinse aid is about 60°. Speed of light: 2.22×10⁸ m/s in rinse aid, 2.00×10⁸ m/s in plastic.','n = c/v for both, or use n₁/n₂ = v₂/v₁ (1). sin C = n₂/n₁ = 2.00/2.22 (1). C = <b>64°</b> (1).']]},
{id:'3C3-polarisation-intensity',code:'3C.3',t:'Polarisation and intensity',s:2,sim:'pol',ex:['Polarised light of intensity 12 W/m² meets an analyser at 30° to its plane. What intensity is transmitted?',['I = I₀ cos²θ', 'I = 12 × cos²30° = 12 × 0.75', 'I = <b>9.0 W/m²</b>']],
body:`${D('Polarised wave','a transverse wave whose oscillations are in <mark>one plane only</mark>. Only transverse waves can be polarised, so polarisation is evidence that light is transverse.')}
<p>A polarising filter transmits only oscillations along its axis. A second filter (the analyser) turned through θ transmits the component A cos θ. At 90° (crossed filters) nothing gets through. Light from reflection is partly polarised, which is how polarising sunglasses cut glare.</p>
${D('Intensity','power per unit area, <mark>I = P / A</mark>, in W/m². <mark>I ∝ amplitude²</mark>. For a point source in open space, <mark>I ∝ 1/r²</mark>.')}
<p>Because I ∝ A², transmitted intensity through an analyser is <mark>I = I₀ cos²θ</mark>.</p>`,
simHint:'Turn the analyser. The arrow after it shrinks like cos θ, and the intensity like cos² θ.',
quiz:[['e','Which of these cannot be polarised?',['Light','Radio waves','Sound','Microwaves'],2,'Sound is longitudinal. Only transverse waves can be polarised.'],
['e','What is the SI unit of intensity?',['W','W/m²','J/m','N/m²'],1,'Power per unit area.'],
['m','Polarised light of intensity I₀ meets an analyser at 60°. What fraction is transmitted?',['1/4','1/2','√3/2','3/4'],0,'cos²60° = 0.5² = 0.25.'],
['h','The amplitude of a wave doubles. What happens to its intensity?',['×2','×4','×½','unchanged'],1,'I ∝ A², so it quadruples.'],
['h','At 2.0 m from a point source the intensity is 8.0 W/m². What is it at 4.0 m?',['4.0 W/m²','2.0 W/m²','1.0 W/m²','0.50 W/m²'],1,'I ∝ 1/r², so doubling r divides I by 4: 2.0 W/m².']],
past:[['Jan 2026 · Unit 2 · Q18(c) · 2 marks','A vertical aerial detects radio waves at maximum intensity. Rotated by 90°, it detects none. Explain this.','The oscillations are in one plane or direction (1), so the radio waves are polarised (1). The aerial acts like a polarising filter.'],
['June 2026 · Unit 2 · Q11 · 3 marks (wording summarised)','Photograph A of a scene has less reflected glare than photograph B. Explain how a polarising filter reduces the glare.','Polarised light has only one plane of oscillation, or a filter transmits only one plane (1). The filter axis is perpendicular to the plane of the reflected polarised light (1), so the filter absorbs most of the reflected light, and photograph A was taken with the filter (1).']]},
{id:'3D1-wave-particle-duality',code:'3D.1',t:'Wave-particle duality',s:2,sim:'dbl',
ex:['Find the de Broglie wavelength of a 1500 kg car moving at 20 m/s.',['p = mv = 1500 × 20 = 3.0×10⁴ kg m/s','λ = h/p = 6.63×10⁻³⁴ / 3.0×10⁴','λ = <b>2.2×10⁻³⁸ m</b>, far too small to ever show wave behaviour']],
body:`<p>Light shows wave behaviour (diffraction, interference, polarisation) <em>and</em> particle behaviour (the photoelectric effect, where energy comes in photons). Electrons, which we think of as particles, also show wave behaviour in diffraction. This is called <b>wave–particle duality</b>.</p>
${D('de Broglie wavelength','every moving particle has a wavelength <mark>λ = h / p = h / mv</mark>, where p is its momentum.')}
<p>For everyday objects p is huge, so λ is too small to notice. For electrons, λ is about the size of an atom, so crystals can diffract them. <mark>Electron diffraction is evidence for the wave nature of matter; the photoelectric effect is evidence for the particle nature of light.</mark></p>
<p>Even when electrons are sent <em>one at a time</em> through a double slit, each lands at one spot (particle behaviour), yet the spots slowly build the interference pattern (wave behaviour).</p>`,
simHint:'Electrons arrive one at a time. Each makes one dot, but the dots build up bright and dark fringes. Changing the fringe number restarts it.',
quiz:[['e','Which observation shows electrons have a wave nature?',['Electron diffraction','Electrons deflected by a magnet','Electrons have charge','Electrons ionise gas'],0,'Diffraction is a wave behaviour.'],
['e','What is the de Broglie wavelength formula?',['λ = hp','λ = h/p','λ = p/h','λ = hf'],1,'λ = h/p, with p = mv.'],
['m','An electron (9.11×10⁻³¹ kg) moves at 2.0×10⁶ m/s. What is its wavelength?',['3.6×10⁻¹⁰ m','3.6×10⁻¹⁹ m','1.8×10⁻¹⁹ m','2.7×10⁻⁴ m'],0,'p = 9.11×10⁻³¹ × 2.0×10⁶ = 1.82×10⁻²⁴; λ = 6.63×10⁻³⁴ / 1.82×10⁻²⁴ = 3.6×10⁻¹⁰ m.'],
['h','The momentum of a particle doubles. What happens to its de Broglie wavelength?',['doubles','halves','unchanged','quadruples'],1,'λ = h/p, so λ ∝ 1/p.'],
['h','Which observation is evidence for the particle nature of light?',['Diffraction at a slit','The photoelectric effect','Polarisation','Interference fringes'],1,'Energy delivered in photons explains the photoelectric effect. The other three are wave behaviours.']],
past:[['June 2026 · Unit 2A · quantum multiple choice (wording reconstructed)','Which of these cannot be explained by wave behaviour: atomic line spectra, electron diffraction, polarisation, refraction?','<b>Atomic line spectra.</b> Discrete photon energies need quantised energy levels (particle-like photons). The other three are wave behaviours.']]},
{id:'3D2-photoelectric-effect',code:'3D.2',t:'The photoelectric effect',s:3,sim:'photo',
ex:['Sodium has work function 3.8×10⁻¹⁹ J. Ultraviolet light of wavelength 300 nm hits it. Find the threshold frequency, the maximum kinetic energy and the maximum speed of the electrons.','Threshold: f₀ = φ/h = 3.8×10⁻¹⁹ / 6.63×10⁻³⁴ = <b>5.7×10¹⁴ Hz</b>','Photon energy: E = hc/λ = 6.63×10⁻³⁴ × 3.00×10⁸ / 300×10⁻⁹ = 6.63×10⁻¹⁹ J','KE max = E − φ = 6.63×10⁻¹⁹ − 3.8×10⁻¹⁹ = <b>2.8×10⁻¹⁹ J</b>','KE = ½mv², so v = √(2 × 2.83×10⁻¹⁹ / 9.11×10⁻³¹) = <b>7.9×10⁵ m/s</b>'],
body:`<p>When light hits a metal surface, electrons can be released. Experiments show:</p>
<p>1. <mark>Threshold frequency:</mark> no electrons below a certain frequency, however intense the light.<br>2. Emission is instant, with no delay.<br>3. The <mark>maximum kinetic energy depends on frequency, not intensity</mark>.<br>4. Above threshold, <mark>more intense light gives more electrons per second</mark>.</p>
<p>Wave theory cannot explain this: it predicts energy would build up over time at any frequency, and that brighter light would give faster electrons. Einstein’s explanation: light comes in packets called <b>photons</b>.</p>
${D('Photon energy','<mark>E = hf = hc/λ</mark>. Planck constant h = 6.63×10⁻³⁴ J s.')}${D('Work function (φ)','the <mark>minimum energy needed to remove an electron</mark> from the metal surface. Each metal has its own value.')}${D('Einstein’s equation','<mark>hf = φ + KE(max)</mark>. One electron absorbs one photon. The threshold frequency is f₀ = φ/h.')}
<p>Brighter light means <em>more photons</em>, not more energy per photon. A graph of KE(max) against f is a straight line: <mark>gradient = h</mark>, intercept on the y-axis = −φ, intercept on the f-axis = f₀. 1 eV = 1.60×10⁻¹⁹ J.</p>`,
simHint:'Pick a metal, then change the colour (frequency) of the light. Below the threshold nothing happens, however many photons. Above it, the electrons come out faster as f rises, and more intensity gives more electrons. The graph shows your point on the KE–frequency line.',
quiz:[['e','What is the work function of a metal?',['The maximum KE of emitted electrons','The minimum energy to remove an electron from the surface','The energy of the light source','The threshold wavelength'],1,'It is the least energy an electron needs to escape the surface.'],
['e','Light above the threshold frequency has its intensity doubled. What happens?',['Electrons have twice the maximum KE','Twice as many electrons per second, same maximum KE','No change at all','Electrons stop being emitted'],1,'Twice the photons means twice the electrons. Each photon’s energy is unchanged.'],
['m','Photons of energy 3.1 eV hit a metal with φ = 2.4 eV. What is the maximum KE?',['5.5 eV','0.7 eV','2.4 eV','7.4 eV'],1,'KE = hf − φ = 3.1 − 2.4 = 0.7 eV.'],
['h','On a graph of KE(max) against frequency, what does the gradient give?',['Work function','Threshold frequency','Planck constant','Electron charge'],2,'KE = hf − φ is a straight line y = mx + c with m = h.'],
['h','Light below the threshold frequency is made ten times brighter. Why are no electrons emitted?',['Each electron absorbs only one photon, and one photon does not have enough energy','The metal reflects bright light','Brighter light has a lower frequency','Electrons need a delay to build up energy'],0,'An electron takes energy from one photon at a time. More photons cannot add up to the missing energy.']],
past:[['June 2026 · Unit 2A · Q2 · 1 mark','The work function for sodium is 3.8×10⁻¹⁹ J. Radiation of frequency f causes the photoelectric effect. Which expression describes f?','<b>f ≥ 3.8×10⁻¹⁹ / 6.63×10⁻³⁴.</b> The photon energy hf must be at least φ, so f must be at least φ/h.']]},
{id:'3D3-electron-diffraction',code:'3D.3',t:'Electron diffraction',s:2,sim:'ediff',
ex:['Electrons are accelerated through 3000 V. Find their de Broglie wavelength.',['eV = ½mv², so v = √(2eV/m) = √(2 × 1.60×10⁻¹⁹ × 3000 / 9.11×10⁻³¹) = 3.25×10⁷ m/s','p = mv = 9.11×10⁻³¹ × 3.25×10⁷ = 2.96×10⁻²³ kg m/s','λ = h/p = 6.63×10⁻³⁴ / 2.96×10⁻²³ = <b>2.2×10⁻¹¹ m</b>']],
body:`<p>Electrons accelerated through a p.d. <em>V</em> gain kinetic energy eV, so <mark>½mv² = eV</mark>. Their wavelength is then <mark>λ = h/√(2meV)</mark>.</p>
<p>When a narrow beam of electrons passes through a thin graphite sample, the carbon atoms act like a grating with spacing about 0.2 nm, similar to the electron wavelength. <mark>The electrons diffract and form rings on a fluorescent screen</mark>. Rings only make sense if electrons behave as waves.</p>
<p><mark>Increase the p.d.</mark> and the electrons have more momentum, so λ is smaller and <mark>the rings shrink</mark> (smaller diffraction angle).</p>
<p><b>Electron microscopes</b> use electrons with wavelengths much shorter than visible light. Less diffraction means <mark>far better resolution</mark>.</p>`,
simHint:'Raise the accelerating voltage: λ falls and the rings shrink. Rings come from graphite’s atom spacings (about 0.213 nm and 0.123 nm).',
quiz:[['e','What does a ring pattern from electrons through graphite show?',['Electrons have a wave nature','Electrons have charge','Graphite is a conductor','Electrons are photons'],0,'Only waves diffract and interfere to give rings.'],
['e','The accelerating voltage is raised. The electron wavelength…',['increases','decreases','stays the same','becomes infinite'],1,'More momentum, so a smaller λ = h/p.'],
['m','Electrons are accelerated through 100 V. What is λ? (λ = h/√(2meV))',['1.2×10⁻¹⁰ m','1.2×10⁻⁹ m','6.6×10⁻³⁴ m','1.2×10⁻¹² m'],0,'p = √(2 × 9.11×10⁻³¹ × 1.60×10⁻¹⁹ × 100) = 5.4×10⁻²⁴; λ = 6.63×10⁻³⁴/5.4×10⁻²⁴ = 1.2×10⁻¹⁰ m.'],
['h','The accelerating voltage is increased by a factor of 4. What happens to λ?',['×4','×2','×½','×¼'],2,'λ ∝ 1/√V, so λ halves.'],
['h','Why can an electron microscope resolve more detail than a light microscope?',['Electrons have shorter wavelengths, so less diffraction','Electrons travel faster than light','Electrons have more charge','Electrons are brighter'],0,'Resolution is limited by diffraction. A shorter wavelength means less spreading.']],
past:[['Practice question (written for this site) · 3 marks','Electrons are accelerated through 2.0 kV. Calculate their de Broglie wavelength.','Use eV = ½mv² (1); p = √(2meV) = √(2 × 9.11×10⁻³¹ × 1.60×10⁻¹⁹ × 2000) = 2.4×10⁻²³ kg m/s (1); λ = h/p = 6.63×10⁻³⁴ / 2.4×10⁻²³ = <b>2.7×10⁻¹¹ m</b> (1).']]},
{id:'3D4-energy-levels',code:'3D.4',t:'Atomic electron energies',s:3,sim:'lev',
ex:['An electron in hydrogen falls from n = 3 (−1.51 eV) to n = 2 (−3.40 eV). Find the photon’s energy, frequency and wavelength.','ΔE = −1.51 − (−3.40) = 1.89 eV','In joules: 1.89 × 1.60×10⁻¹⁹ = <b>3.02×10⁻¹⁹ J</b>','f = ΔE/h = 3.02×10⁻¹⁹ / 6.63×10⁻³⁴ = <b>4.56×10¹⁴ Hz</b>','λ = c/f = 3.00×10⁸ / 4.56×10¹⁴ = <b>658 nm</b>, which is red'],
body:`<p>Electrons in an atom can only have certain energies, called <b>energy levels</b>. Energies are negative because the electron is bound; <mark>0 eV is a free electron</mark>. The lowest level is the <b>ground state</b>.</p>
${D('Excitation','an electron <mark>absorbs a photon and moves up</mark> to a higher level. It happens only if the photon energy equals the gap exactly: hf = E₂ − E₁.')}${D('De-excitation','an electron falls to a lower level and <mark>emits a photon</mark> with energy hf = E₂ − E₁.')}${D('Ionisation energy','the energy needed to remove an electron from the ground state to 0 eV. For hydrogen, 13.6 eV.')}
<p>Each atom has its own set of levels, so it emits and absorbs only certain wavelengths: a <mark>line spectrum</mark> that acts as a fingerprint. A photon that does not match a gap is not absorbed. This is evidence for quantised energy levels. For hydrogen, jumps to n = 1 give ultraviolet, and jumps to n = 2 give visible light.</p>
<p>A photon with <em>more</em> energy than the ionisation energy can still ionise the atom, with the extra energy becoming kinetic energy.</p>`,
simHint:'Choose the atom and the start and end levels. If the end is higher the atom absorbs a photon; if lower it emits one. The photon colour shows its wavelength. Levels are drawn to scale.',
quiz:[['e','An electron moves from n = 1 to n = 3. What happens?',['It emits a photon','It absorbs a photon','Nothing','It becomes free'],1,'Moving up needs energy, from an absorbed photon.'],
['e','The ground state energy of hydrogen is −13.6 eV. What is its ionisation energy?',['−13.6 eV','13.6 eV','1.36 eV','0 eV'],1,'It takes 13.6 eV to raise the electron to 0 eV.'],
['m','Hydrogen: n = 3 (−1.51 eV) falls to n = 1 (−13.6 eV). What is the photon energy?',['12.1 eV','15.1 eV','1.51 eV','13.6 eV'],0,'ΔE = −1.51 − (−13.6) = 12.1 eV.'],
['h','A 5.0 eV photon hits hydrogen in its ground state. Gaps are 10.2, 12.1 and 12.75 eV. What happens?',['It excites the electron to n = 2','It excites it to n = 3','It is not absorbed','It ionises the atom'],2,'5.0 eV matches no gap and is below the ionisation energy, so the photon passes by.'],
['h','An electron in the n = 4 level can fall back to the ground state through any route. How many different photon energies are possible?',['3','4','6','8'],2,'Transitions: 4→3, 4→2, 4→1, 3→2, 3→1, 2→1, which is 6.']],
past:[['June 2026 · Unit 2A · quantum multiple choice (wording reconstructed)','Which of these cannot be explained by wave behaviour: atomic line spectra, electron diffraction, polarisation, refraction?','<b>Atomic line spectra.</b> The discrete photon energies come from quantised energy levels. Electron diffraction, polarisation and refraction are all explained by wave behaviour.']]}
]
});
/* ---------- SIMULATIONS ---------- */
Object.assign(SIMS,{
wave:{c:[['A','Amplitude A (m)',.2,1,.05,.6],['f','Frequency f (Hz)',1,10,.5,4],['L','Wavelength λ (m)',.5,4,.1,2]],anim:1,
draw(x,s,w,h,t){const c=col;x.strokeStyle=c('--ln');x.beginPath();x.moveTo(0,h/2);x.lineTo(w,h/2);x.stroke();
const px=w/8,py=h/2.4;x.strokeStyle=c('--ac');x.lineWidth=3;x.beginPath();
for(let i=0;i<=w;i++){const X=i/px,y=s.A*Math.sin(2*Math.PI*(X/s.L-s.f*t*.12));i?x.lineTo(i,h/2-y*py):x.moveTo(i,h/2-y*py)}x.stroke();
x.strokeStyle=c('--w2');x.lineWidth=2;x.beginPath();x.moveTo(10,h/2);x.lineTo(10,h/2-s.A*py);x.moveTo(40,h-14);x.lineTo(40+s.L*px,h-14);x.stroke();
x.fillStyle=c('--w2');x.font='14px sans-serif';x.fillText('A',16,h/2-s.A*py/2);x.fillText('λ',40+s.L*px/2-3,h-20)},
out:s=>`T = ${(1/s.f).toFixed(3)} s &nbsp; v = fλ = ${(s.f*s.L).toFixed(2)} m/s`},
snell:{c:[['i','Angle of incidence (°)',0,89,1,35],['n1','n₁ (top)',1,2,.01,1.52],['n2','n₂ (bottom)',1,2,.01,1.33]],
draw(x,s,w,h){const c=col,cx=w/2,cy=h/2,R=h*.42,r=Math.PI/180,a=s.i*r;x.fillStyle=c('--ln');x.globalAlpha=.25;x.fillRect(0,cy,w,h/2);x.globalAlpha=1;
x.strokeStyle=c('--mu');x.setLineDash([5,5]);x.beginPath();x.moveTo(cx,10);x.lineTo(cx,h-10);x.stroke();x.setLineDash([]);x.beginPath();x.moveTo(0,cy);x.lineTo(w,cy);x.stroke();
const ray=(ang,dir,k,al)=>{x.globalAlpha=al;x.strokeStyle=c(k);x.lineWidth=3;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+dir*Math.sin(ang)*R*1.3,cy+Math.cos(ang)*R*(dir==-2?1:1)*(k=='--ac'?-1:1)*(1));x.stroke();x.globalAlpha=1};
const q=s.n1*Math.sin(a)/s.n2;
x.strokeStyle=c('--ac');x.lineWidth=3;x.beginPath();x.moveTo(cx-Math.sin(a)*R*1.3,cy-Math.cos(a)*R);x.lineTo(cx,cy);x.stroke();
x.strokeStyle=c('--w2');x.beginPath();x.moveTo(cx,cy);
if(q>1){x.lineTo(cx+Math.sin(a)*R*1.3,cy-Math.cos(a)*R)}else{const b=Math.asin(q);x.lineTo(cx+Math.sin(b)*R*1.3,cy+Math.cos(b)*R)}x.stroke();
x.fillStyle=c('--fg');x.font='14px sans-serif';x.fillText('n₁ = '+s.n1.toFixed(2),10,24);x.fillText('n₂ = '+s.n2.toFixed(2),10,h-12)},
out:s=>{const q=s.n1*Math.sin(s.i*Math.PI/180)/s.n2,C=s.n1>s.n2?Math.asin(s.n2/s.n1)*180/Math.PI:null;
return (q>1?'<b>Total internal reflection</b>':`Refracted angle = ${(Math.asin(q)*180/Math.PI).toFixed(1)}°`)+(C?` &nbsp; Critical angle = ${C.toFixed(1)}°`:' &nbsp; n₁ ≤ n₂: no critical angle')}},
grating:{c:[['N','Lines per mm',100,800,10,450],['l','Wavelength (nm)',400,700,5,650]],
draw(x,s,w,h){const c=col,d=1e-3/s.N,l=s.l*1e-9,L=2,sc=h/3.4,gx=70,sx=w-60;
x.strokeStyle=c('--mu');x.lineWidth=2;x.beginPath();x.moveTo(sx,4);x.lineTo(sx,h-4);x.moveTo(gx,h/2-20);x.lineTo(gx,h/2+20);x.stroke();
x.fillStyle=c('--fg');x.font='13px sans-serif';x.fillText('laser',8,h/2-6);x.fillText('grating',gx-20,h/2+36);x.fillText('screen',sx-20,h-6);
const col2=`hsl(${Math.round((700-s.l)*.9)},90%,55%)`;x.fillStyle=col2;x.strokeStyle=col2;x.lineWidth=1;
for(let n=-Math.floor(d/l);n<=Math.floor(d/l);n++){const sn=n*l/d,y=h/2-Math.tan(Math.asin(sn))*L*sc;if(Math.abs(y-h/2)>h/2-4)continue;
x.globalAlpha=.4;x.beginPath();x.moveTo(gx,h/2);x.lineTo(sx,y);x.stroke();x.globalAlpha=1;x.beginPath();x.arc(sx,y,6,0,7);x.fill()}},
out:s=>{const d=1e-3/s.N,l=s.l*1e-9,m=Math.floor(d/l+1e-9);return `d = ${(d*1e6).toFixed(2)}×10⁻⁶ m &nbsp; θ₁ = ${(Math.asin(l/d)*180/Math.PI).toFixed(1)}° &nbsp; max order = ${m} &nbsp; dots = ${2*m+1}`}}});
SIMS.long={c:[['L','Wavelength (units)',2,6,.5,4],['f','Frequency (Hz)',.5,3,.5,1]],anim:1,
draw(x,s,w,h,t){const c=col,A=c('--ac'),B=c('--w2'),k=2*Math.PI/(s.L*40),ph=2*Math.PI*s.f*t*.5;x.font='14px sans-serif';x.fillStyle=c('--mu');x.fillText('Transverse: particles move up and down, wave moves right',8,16);x.fillText('Longitudinal: particles move left and right, wave moves right',8,h/2+8);
for(let i=0;i<64;i++){const x0=20+i*9.5,u=14*Math.sin(k*x0-ph),m=i==21;x.fillStyle=m?B:A;x.beginPath();x.arc(x0,h*.27+u*1.5,m?5:3.5,0,7);x.fill();
for(let r=0;r<3;r++){x.fillStyle=m&&r==1?B:A;x.beginPath();x.arc(x0+u,h*.65+r*26,m&&r==1?5:3.5,0,7);x.fill()}}},
out:s=>`Particles bunch up at compressions and spread at rarefactions. λ = ${s.L} units.`};
SIMS.super={c:[['p','Phase difference φ (°)',0,360,15,0],['A','Amplitude of each wave',.2,.5,.05,.4]],anim:1,
draw(x,s,w,h,t){const c=col,k=2*Math.PI/200,wt=t*2,ph=s.p*Math.PI/180,y0=h/2,py=h/2.4;x.strokeStyle=c('--ln');x.beginPath();x.moveTo(0,y0);x.lineTo(w,y0);x.stroke();
const cu=(f,st,lw)=>{x.strokeStyle=c(st);x.lineWidth=lw;x.beginPath();for(let i=0;i<=w;i++){const y=y0-f(i)*py;i?x.lineTo(i,y):x.moveTo(i,y)}x.stroke()};
x.fillStyle=c('--mu');x.strokeStyle=c('--mu');x.lineWidth=1;x.font='12px sans-serif';for(let m=0;m*50<=w;m++){x.beginPath();x.moveTo(m*50,y0-5);x.lineTo(m*50,y0+5);x.stroke();x.fillText(m*90+'°',m*50+2,y0+18)}
cu(i=>s.A*Math.sin(k*i-wt),'--ac',2);cu(i=>s.A*Math.sin(k*i-wt+ph),'--w2',2);cu(i=>s.A*(Math.sin(k*i-wt)+Math.sin(k*i-wt+ph)),'--fg',4)},
out:s=>{const a=2*s.A*Math.abs(Math.cos(s.p*Math.PI/360));return `Path difference = ${(s.p/360).toFixed(2)}λ &nbsp; Resultant amplitude = 2A|cos(φ/2)| = ${a.toFixed(2)} `+(s.p%360==0?'(constructive)':s.p==180?'(destructive)':'')}};
SIMS.stat={c:[['n','Harmonic n',1,6,1,2],['v','Wave speed v (m/s)',20,80,5,40]],anim:1,
draw(x,s,w,h,t){const c=col,x0=30,L=w-60,k=s.n*Math.PI/L,wt=t*2*Math.sqrt(s.n),y0=h/2,py=h/4;x.strokeStyle=c('--ln');x.beginPath();x.moveTo(x0,y0);x.lineTo(x0+L,y0);x.stroke();
const cu=(f,st,lw)=>{x.strokeStyle=c(st);x.lineWidth=lw;x.beginPath();for(let i=0;i<=L;i++){const y=y0-f(i)*py;i?x.lineTo(x0+i,y):x.moveTo(x0+i,y)}x.stroke()};
cu(i=>.5*Math.sin(k*i-wt),'--ac',1.5);cu(i=>.5*Math.sin(k*i+wt),'--w2',1.5);cu(i=>Math.sin(k*i)*Math.cos(wt),'--fg',4);
x.fillStyle=c('--fg');for(let m=0;m<=s.n;m++){x.beginPath();x.arc(x0+m*L/s.n,y0,6,0,7);x.fill()}},
out:s=>`L = 2.00 m, λ = 2L/n = ${(4/s.n).toFixed(2)} m, f = nv/2L = ${s.n*s.v/4} Hz = ${s.n} × f₁ (f₁ = ${s.v/4} Hz) &nbsp; ${s.n+1} nodes (dots), ${s.n} antinodes`};
SIMS.interf={c:[['d','Source separation (units)',1,6,.5,3],['l','Wavelength (units)',.5,2,.1,1]],anim:1,
draw(x,s,w,h,t){const c=col,A=c('--ac'),B=c('--w2'),u=30,k=2*Math.PI/(s.l*u),wt=t*3,a=h/2-s.d*u/2,b=h/2+s.d*u/2;
for(let i=60;i<w;i+=4)for(let j=0;j<h;j+=4){const v=(Math.cos(k*Math.hypot(i-60,j-a)-wt)+Math.cos(k*Math.hypot(i-60,j-b)-wt))/2;x.fillStyle=v>0?A:B;x.globalAlpha=Math.abs(v)*.9;x.fillRect(i,j,4,4)}
x.globalAlpha=1;x.fillStyle=c('--fg');[a,b].forEach(y=>{x.beginPath();x.arc(60,y,6,0,7);x.fill()})},
out:s=>`Strong waves where path difference = nλ (${2*Math.floor(s.d/s.l)+1} lines). Faint lines are minima, at (n+½)λ.`};
SIMS.huy={c:[['a','Gap width a (units)',.5,6,.5,3],['l','Wavelength λ (units)',.5,2,.1,1]],anim:1,
draw(x,s,w,h,t){const c=col,u=36,l=s.l*u,bx=230,g=s.a*u,ph=(t*30)%l;x.strokeStyle=c('--ac');x.lineWidth=2;
for(let m=1;;m++){const p=bx+ph-m*l;if(p<0)break;x.beginPath();x.moveTo(p,0);x.lineTo(p,h);x.stroke()}
x.fillStyle=c('--fg');x.fillRect(bx,0,6,h/2-g/2);x.fillRect(bx,h/2+g/2,6,h/2-g/2);
const n=g<l*1.2?1:Math.min(24,Math.round(g/(l/3)));x.save();x.beginPath();x.rect(bx+6,0,w,h);x.clip();x.strokeStyle=c('--w2');x.lineWidth=1.5;x.globalAlpha=Math.max(.15,.7/Math.sqrt(n));
for(let j=0;j<n;j++){const y=n==1?h/2:h/2-g/2+(j+.5)*g/n;for(let r=ph;r<w;r+=l){x.beginPath();x.arc(bx+3,y,r,0,7);x.stroke()}}x.restore();
const sx=w-40,D=sx-bx,I0=x=>x;x.fillStyle=c('--cv');x.fillRect(sx-52,0,w,h);x.fillStyle='#0a0f14';x.fillRect(sx,0,26,h);x.strokeStyle=c('--w2');x.lineWidth=2;x.beginPath();
for(let y=0;y<=h;y+=2){const sn=(y-h/2)/Math.hypot(D,y-h/2),b=Math.PI*g*sn/l,I=b?(Math.sin(b)/b)**2:1;x.globalAlpha=1;y?x.lineTo(sx-4-I*44,y):x.moveTo(sx-4-I*44,y);x.fillStyle='#ffe9a8';x.globalAlpha=Math.min(1,I*1.2);x.fillRect(sx,y,26,2)}
x.globalAlpha=1;x.stroke();x.fillStyle=c('--mu');x.font='12px sans-serif';x.fillText('screen',sx-6,h-6);x.fillText('graph of intensity',sx-100,14)},
out:s=>{const q=s.a/s.l;return `a/λ = ${q.toFixed(1)}: `+(q<=1.5?'strong spreading (diffraction is most noticeable): one wide bright spot on the screen':'little spreading: a narrow bright spot with faint side spots')}};
SIMS.pol={c:[['t','Analyser angle θ (°)',0,90,5,45],['I','Intensity I₀ reaching analyser (W/m²)',10,100,10,100]],
draw(x,s,w,h){const c=col,cy=h/2,a=s.t*Math.PI/180,ar=(cx,g,len,k)=>{x.strokeStyle=c(k);x.lineWidth=4;x.beginPath();x.moveTo(cx-Math.sin(g)*len,cy+Math.cos(g)*len);x.lineTo(cx+Math.sin(g)*len,cy-Math.cos(g)*len);x.stroke()};
x.font='14px sans-serif';x.fillStyle=c('--mu');for(let g=0;g<4;g++)ar(60,g*Math.PI/4,60,'--ln');x.fillText('unpolarised',20,h-12);
ar(200,0,90,'--mu');x.fillText('polariser',160,h-12);ar(300,0,60,'--ac');x.fillText('polarised',265,h-12);
ar(440,a,90,'--mu');x.fillText('analyser at θ',395,h-12);ar(570,a,60*Math.cos(a),'--w2');x.fillText('transmitted',530,h-12)},
out:s=>{const q=Math.cos(s.t*Math.PI/180)**2;return `Amplitude × ${Math.sqrt(q).toFixed(2)} &nbsp; I = I₀cos²θ = ${(s.I*q).toFixed(1)} W/m²`}};
SIMS.hug={c:[['m','Wavefront (0 plane, 1 circular)',0,1,1,0],['n','Number of wavelets',4,24,2,10]],anim:1,
draw(x,s,w,h,t){const c=col,A=c('--ac'),B=c('--w2'),n=s.n,cy=h/2,r=(t*35)%110+4;x.lineWidth=2;
if(!s.m){const x0=140,H=180;x.strokeStyle=A;x.globalAlpha=.4;x.lineWidth=4;x.beginPath();x.moveTo(x0,cy-H/2);x.lineTo(x0,cy+H/2);x.stroke();x.globalAlpha=1;
x.save();x.beginPath();x.rect(x0,0,w,h);x.clip();x.strokeStyle=B;x.lineWidth=1.5;for(let j=0;j<n;j++){x.beginPath();x.arc(x0,cy-H/2+j*H/(n-1),r,0,7);x.stroke()}x.restore();
x.fillStyle=B;for(let j=0;j<n;j++){x.beginPath();x.arc(x0,cy-H/2+j*H/(n-1),4,0,7);x.fill()}
x.strokeStyle=A;x.lineWidth=4;x.beginPath();x.moveTo(x0+r,cy-H/2);x.lineTo(x0+r,cy+H/2);x.stroke()}
else{const R0=70,cx=260;x.strokeStyle=A;x.globalAlpha=.4;x.lineWidth=4;x.beginPath();x.arc(cx,cy,R0,0,7);x.stroke();x.globalAlpha=1;
x.strokeStyle=B;x.lineWidth=1.5;for(let j=0;j<n;j++){const a=2*Math.PI*j/n,px=cx+R0*Math.cos(a),py=cy+R0*Math.sin(a);x.beginPath();x.arc(px,py,r,0,7);x.stroke();x.fillStyle=B;x.beginPath();x.arc(px,py,4,0,7);x.fill()}
x.strokeStyle=A;x.lineWidth=4;x.beginPath();x.arc(cx,cy,R0+r,0,7);x.stroke()}},
out:s=>`Wavelet radius r = vt grows with time. The new wavefront (bold) touches every wavelet.`};
SIMS.int2={c:[['s','Slit separation s (mm)',.1,.5,.05,.25],['l','Wavelength (nm)',400,700,10,600],['P','Point P on screen (mm)',-20,20,.5,6]],anim:1,
draw(x,s,w,h,t){const c=col,D=2,sm=s.s*1e-3,l=s.l*1e-9,dl=sm*s.P*1e-3/D,ph=2*Math.PI*dl/l,wt=t*3,k=2*Math.PI/70,gw=430,I=Math.cos(ph/2)**2;
[[45,'Wave from slit 1 arriving at P','--ac',0,14],[118,'Wave from slit 2 arriving at P (shifted by the phase difference)','--w2',ph,86],[208,'Resultant at P (sum)','--fg',-1,160]].forEach(([y0,lb,st,p,ly])=>{
x.strokeStyle=c('--ln');x.lineWidth=1;x.beginPath();x.moveTo(10,y0);x.lineTo(gw,y0);x.stroke();x.fillStyle=c('--mu');x.font='12px sans-serif';x.fillText(lb,12,ly);
x.strokeStyle=c(st);x.lineWidth=p==-1?4:2;x.beginPath();for(let i=0;i<=gw-10;i++){const v=p==-1?Math.sin(k*i-wt)+Math.sin(k*i-wt-ph):Math.sin(k*i-wt-p),y=y0-v*22;i?x.lineTo(10+i,y):x.moveTo(10+i,y)}x.stroke()});
const sx=520,hue=`hsl(${Math.round((700-s.l)*.9)},90%,55%)`;x.fillStyle='#0a0f14';x.fillRect(sx,0,50,h);
for(let y=0;y<h;y+=2){const pm=(h/2-y)/(h/2)*20,q=Math.cos(Math.PI*sm*pm*1e-3/(l*D))**2;x.globalAlpha=q;x.fillStyle=hue;x.fillRect(sx,y,50,2)}
x.globalAlpha=1;const py=h/2-s.P/20*(h/2);x.fillStyle=c('--fg');x.beginPath();x.moveTo(sx-4,py);x.lineTo(sx-16,py-7);x.lineTo(sx-16,py+7);x.fill();x.fillText('P',sx-34,py+4);x.fillStyle=c('--mu');x.fillText('screen',sx+4,h-6)},
out:s=>{const D=2,sm=s.s*1e-3,l=s.l*1e-9,dl=sm*s.P*1e-3/D,I=Math.cos(Math.PI*dl/l)**2;return `Path difference = ${(dl/l).toFixed(2)}λ, phase difference = ${(360*dl/l).toFixed(0)}° &nbsp; `+(I>.9?'<b>bright spot</b>':I<.1?'<b>dark gap</b>':'in between')+` &nbsp; Spot spacing λD/s = ${(l*D/sm*1e3).toFixed(1)} mm`}};
const MET=[['Caesium',2.1],['Sodium',2.4],['Zinc',4.3],['Copper',4.7],['Platinum',5.6]];
SIMS.photo={c:[['m','Metal (1 Cs, 2 Na, 3 Zn, 4 Cu, 5 Pt)',1,5,1,2],['f','Light frequency (×10¹⁴ Hz)',2,14,.5,8],['I','Intensity (photons)',1,8,1,3]],anim:1,
draw(x,s,w,h,T){const c=col,ph=MET[s.m-1][1],E=.4136*s.f,KE=E-ph,hue=(s.f-2)/12*270,pc=`hsl(${hue},90%,55%)`;
x.fillStyle=c('--mu');x.fillRect(380,10,18,h-20);x.font='12px sans-serif';x.fillText(MET[s.m-1][0],342,h-2);
for(let i=0;i<s.I;i++){const u=(T*70+i*560/s.I)%560,yy=35+(i*83)%190;if(u<380){x.strokeStyle=pc;x.lineWidth=2;x.beginPath();for(let k=0;k<=18;k++){const px=u-18+k;k?x.lineTo(px,yy+5*Math.sin(k)):x.moveTo(px,yy)}x.stroke()}
else if(KE>0){const d=(u-380)*(.25+.45*Math.sqrt(KE/6));x.fillStyle=c('--fg');x.beginPath();x.arc(380-d,yy,4,0,7);x.fill()}}
const gx=f=>450+f*11.25,gy=e=>130-e*18;x.strokeStyle=c('--ln');x.lineWidth=1;x.beginPath();x.moveTo(450,20);x.lineTo(450,240);x.moveTo(450,130);x.lineTo(635,130);x.stroke();
x.strokeStyle=c('--ac');x.lineWidth=2.5;x.beginPath();x.moveTo(gx(0),gy(-ph));x.lineTo(gx(16),gy(.4136*16-ph));x.stroke();
x.fillStyle=c('--mu');x.font='11px sans-serif';x.fillText('KE max (eV)',455,16);x.fillText('f (×10¹⁴ Hz)',560,124);x.fillText('−φ',432,gy(-ph)+4);x.fillText('f₀',gx(ph/.4136)-5,146);x.fillText('gradient = h',510,225);
x.fillStyle=c('--w2');x.beginPath();x.arc(gx(s.f),gy(KE),6,0,7);x.fill()},
out:s=>{const [n,ph]=MET[s.m-1],E=.4136*s.f;return `${n}: φ = ${ph} eV, f₀ = ${(ph/.4136).toFixed(1)}×10¹⁴ Hz &nbsp; Photon energy = ${E.toFixed(2)} eV &nbsp; `+(E>ph?`<b>electrons emitted</b>, KE max = ${(E-ph).toFixed(2)} eV, ${s.I} photons per cycle`:'<b>no electrons</b>: photon energy below φ, however bright')}};
const LV=[['Hydrogen',[-13.6,-3.40,-1.51,-0.85]],['Mercury (simplified)',[-10.4,-5.5,-3.7,-1.6]]];
SIMS.lev={c:[['a','Atom (1 H, 2 Hg)',1,2,1,1],['f','Start level n',1,4,1,1],['t','End level n',1,4,1,3]],anim:1,
draw(x,s,w,h,T){const c=col,[nm,L]=LV[s.a-1],ys=e=>24+e/L[0]*(h-48),F=s.f-1,G=s.t-1,tt=T%6,dE=Math.abs(L[G]-L[F]),lam=1240/(dE||1);
x.font='12px sans-serif';x.strokeStyle=c('--mu');x.fillStyle=c('--mu');x.lineWidth=2;x.beginPath();x.moveTo(150,24);x.lineTo(300,24);x.stroke();x.fillText('0 eV (free)',310,28);
L.forEach((e,i)=>{x.beginPath();x.moveTo(150,ys(e));x.lineTo(300,ys(e));x.stroke();x.fillText(`n = ${i+1}   ${e} eV`,310,ys(e)+4)});x.fillText(nm,10,16);
const col2=lam<380?'#a070ff':lam>700?'#c44':`hsl(${Math.round((700-lam)/320*270)},90%,55%)`,ph=(px,py)=>{x.strokeStyle=col2;x.lineWidth=2.5;x.beginPath();for(let k=0;k<=24;k++){k?x.lineTo(px-24+k,py+5*Math.sin(k*.9)):x.moveTo(px-24,py)}x.stroke()};
if(F==G)return;const up=G>F,yF=ys(L[F]),yG=ys(L[G]);let ey=yF,a=up?2:2.5,b=a+.6;
if(tt>=a&&tt<b)ey=yF+(yG-yF)*(tt-a)/.6;else if(tt>=b)ey=yG;
if(up&&tt<2)ph(tt/2*205+20,yF);if(!up&&tt>3.1)ph(240+(tt-3.1)*130,yG);
x.fillStyle=c('--fg');x.beginPath();x.arc(225,ey-6,6,0,7);x.fill()},
out:s=>{const L=LV[s.a-1][1],F=L[s.f-1],G=L[s.t-1];if(s.f==s.t)return 'Choose two different levels.';const dE=Math.abs(G-F),l=1240/dE;return `${G>F?'<b>Absorbs</b>':'<b>Emits</b>'} a photon: ΔE = ${dE.toFixed(2)} eV, f = ${(dE*1.602e-19/6.626e-34/1e14).toFixed(2)}×10¹⁴ Hz, λ = ${l.toFixed(0)} nm (${l<380?'ultraviolet':l>700?'infrared':'visible'})`}};
SIMS.gwork={c:[['t','Angle θ (°)',0,90,1,30]],
draw(x,s,w,h){const c=col,th=s.t*Math.PI/180,d=48,l=24,x0=90,cy=h/2,u=[Math.cos(th),-Math.sin(th)],q=[Math.sin(th),Math.cos(th)];
x.fillStyle=c('--fg');x.fillRect(x0-3,0,6,h);for(let j=-2;j<=2;j++){const y=cy+j*d;x.fillStyle=c('--cv');x.fillRect(x0-4,y-4,8,8);
x.strokeStyle=c('--ln');x.lineWidth=1;x.beginPath();x.moveTo(x0,y);x.lineTo(x0+u[0]*480,y+u[1]*480);x.stroke();x.strokeStyle=c('--ac');x.lineWidth=2.5;
for(let m=1;m<=19;m++){const px=x0+u[0]*m*l,py=y+u[1]*m*l;x.beginPath();x.moveTo(px-q[0]*9,py-q[1]*9);x.lineTo(px+q[0]*9,py+q[1]*9);x.stroke()}}
x.fillStyle=c('--mu');x.font='12px sans-serif';x.fillText('slits (spacing d = 2λ)',12,16)},
out:s=>{const pd=2*Math.sin(s.t*Math.PI/180),f=Math.abs(pd-Math.round(pd));return `Path difference between neighbouring slits = d sin θ = ${pd.toFixed(2)}λ &nbsp; `+(f<.03?'<b>whole number: crests line up, bright maximum</b>':'crests do not line up: the waves cancel overall')}};
const DB={k:'',d:[],t:0};
SIMS.dbl={c:[['k','Number of fringes',2,12,1,6],['n','Electrons per second',1,30,1,10]],anim:1,
draw(x,s,w,h,T){const c=col,X0=60,W=520,Y0=20,H=h-60;if(DB.k!=s.k||T<DB.t){DB.k=s.k;DB.d=[]}
let add=Math.round((T-DB.t)*s.n*4);DB.t=T;while(add-->0&&DB.d.length<5000){for(let g=0;g<60;g++){const u=Math.random(),y=Math.random();if(Math.random()<Math.cos(Math.PI*s.k*(u-.5))**2){DB.d.push([u,y]);break}}}
x.fillStyle='#0a0f14';x.fillRect(X0,Y0,W,H);x.fillStyle='#ffe9a8';x.globalAlpha=.85;DB.d.forEach(([u,y])=>x.fillRect(X0+u*W,Y0+y*H,2,2));x.globalAlpha=1;
x.fillStyle=c('--mu');x.font='12px sans-serif';x.fillText('detector screen: each dot is one electron',X0,h-30)},
out:s=>`${DB.d.length} electrons detected. Each arrives as a particle, but together they make the fringes of a wave.`};
SIMS.ediff={c:[['V','Accelerating voltage (kV)',1,10,.5,3]],
draw(x,s,w,h){const c=col,V=s.V*1000,l=1.226/Math.sqrt(V),cx=470,cy=h/2;x.fillStyle=c('--mu');x.font='12px sans-serif';x.fillText('electron gun',8,cy-16);x.fillRect(20,cy-5,60,10);
x.strokeStyle=c('--ac');x.lineWidth=3;x.beginPath();x.moveTo(80,cy);x.lineTo(250,cy);x.stroke();x.fillStyle=c('--fg');x.fillRect(250,cy-40,4,80);x.fillStyle=c('--mu');x.fillText('graphite',232,cy+56);
x.fillStyle='#0a0f14';x.beginPath();x.arc(cx,cy,cy-4,0,7);x.fill();x.fillStyle='#ffe9a8';x.beginPath();x.arc(cx,cy,5,0,7);x.fill();x.strokeStyle='#ffe9a8';x.lineWidth=5;
[.213,.123].forEach(d=>{const r=Math.tan(Math.asin(Math.min(1,l/d)))*450;if(r<cy-8){x.beginPath();x.arc(cx,cy,r,0,7);x.stroke();x.strokeStyle='#ffe9a8'}});
x.fillStyle=c('--mu');x.fillText('screen',cx-18,h-2)},
out:s=>{const l=1.226/Math.sqrt(s.V*1000);return `λ = h/√(2meV) = ${l.toFixed(4)} nm (${(l*1e-9).toExponential(2)} m). Higher voltage: smaller λ, smaller rings.`}};
