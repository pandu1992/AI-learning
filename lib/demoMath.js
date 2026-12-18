// Math behind each algorithm, keyed by demo slug. Bilingual (id/en).
// Shape per language:
//   {
//     formulas: [{ tex: "LaTeX string", caption: "what it is" }],
//     symbols:  [{ sym: "LaTeX symbol", meaning: "plain text" }],
//     intuition: "one-line intuition",
//   }
// LaTeX note: escape backslashes for JS strings (e.g. "\\sum").

export const demoMath = {
  // ==================== MACHINE LEARNING ====================
  "supervised-knn": {
    id: {
      formulas: [
        { tex: "d(x, y) = \\sqrt{\\sum_{i=1}^{n} (x_i - y_i)^2}", caption: "Jarak Euclidean antara dua titik." },
        { tex: "\\hat{y} = \\operatorname*{mode}\\{\\, y_j : j \\in N_k(x) \\,\\}", caption: "Prediksi = kelas terbanyak di antara k tetangga terdekat." },
      ],
      symbols: [
        { sym: "x, y", meaning: "dua titik data (vektor fitur)" },
        { sym: "n", meaning: "jumlah fitur (dimensi)" },
        { sym: "k", meaning: "banyaknya tetangga yang dipertimbangkan" },
        { sym: "N_k(x)", meaning: "himpunan k tetangga terdekat dari x" },
      ],
      intuition: "Ukur jarak ke semua titik, ambil k terdekat, lalu ikuti suara terbanyak.",
    },
    en: {
      formulas: [
        { tex: "d(x, y) = \\sqrt{\\sum_{i=1}^{n} (x_i - y_i)^2}", caption: "Euclidean distance between two points." },
        { tex: "\\hat{y} = \\operatorname*{mode}\\{\\, y_j : j \\in N_k(x) \\,\\}", caption: "Prediction = majority class among the k nearest neighbors." },
      ],
      symbols: [
        { sym: "x, y", meaning: "two data points (feature vectors)" },
        { sym: "n", meaning: "number of features (dimensions)" },
        { sym: "k", meaning: "number of neighbors considered" },
        { sym: "N_k(x)", meaning: "set of the k nearest neighbors of x" },
      ],
      intuition: "Measure distance to all points, take the k closest, then follow the majority vote.",
    },
  },

  "unsupervised-kmeans": {
    id: {
      formulas: [
        { tex: "J = \\sum_{i=1}^{k} \\sum_{x \\in C_i} \\lVert x - \\mu_i \\rVert^2", caption: "Fungsi objektif: total jarak kuadrat ke centroid (diminimalkan)." },
        { tex: "\\mu_i = \\frac{1}{|C_i|} \\sum_{x \\in C_i} x", caption: "Centroid = rata-rata semua titik di cluster." },
      ],
      symbols: [
        { sym: "k", meaning: "jumlah cluster" },
        { sym: "C_i", meaning: "cluster ke-i" },
        { sym: "\\mu_i", meaning: "centroid (pusat) cluster ke-i" },
        { sym: "\\lVert \\cdot \\rVert", meaning: "panjang (norma) vektor" },
      ],
      intuition: "Ulangi: tiap titik ikut centroid terdekat, lalu centroid pindah ke rata-rata anggotanya.",
    },
    en: {
      formulas: [
        { tex: "J = \\sum_{i=1}^{k} \\sum_{x \\in C_i} \\lVert x - \\mu_i \\rVert^2", caption: "Objective: total squared distance to centroids (minimized)." },
        { tex: "\\mu_i = \\frac{1}{|C_i|} \\sum_{x \\in C_i} x", caption: "Centroid = mean of all points in the cluster." },
      ],
      symbols: [
        { sym: "k", meaning: "number of clusters" },
        { sym: "C_i", meaning: "the i-th cluster" },
        { sym: "\\mu_i", meaning: "centroid (center) of cluster i" },
        { sym: "\\lVert \\cdot \\rVert", meaning: "vector length (norm)" },
      ],
      intuition: "Repeat: each point joins its nearest centroid, then centroids move to their members' mean.",
    },
  },

  regression: {
    id: {
      formulas: [
        { tex: "\\hat{y} = m x + b", caption: "Regresi linear: garis lurus." },
        { tex: "\\text{MSE} = \\frac{1}{n} \\sum_{i=1}^{n} (\\hat{y}_i - y_i)^2", caption: "Mean Squared Error — yang diminimalkan." },
        { tex: "\\sigma(z) = \\frac{1}{1 + e^{-z}}", caption: "Regresi logistik: fungsi sigmoid untuk probabilitas." },
      ],
      symbols: [
        { sym: "m", meaning: "kemiringan (slope)" },
        { sym: "b", meaning: "perpotongan (intercept)" },
        { sym: "\\hat{y}", meaning: "nilai prediksi" },
        { sym: "z", meaning: "input linear (mis. m x + b)" },
      ],
      intuition: "Cari garis yang membuat rata-rata selisih kuadrat sekecil mungkin.",
    },
    en: {
      formulas: [
        { tex: "\\hat{y} = m x + b", caption: "Linear regression: a straight line." },
        { tex: "\\text{MSE} = \\frac{1}{n} \\sum_{i=1}^{n} (\\hat{y}_i - y_i)^2", caption: "Mean Squared Error — what we minimize." },
        { tex: "\\sigma(z) = \\frac{1}{1 + e^{-z}}", caption: "Logistic regression: sigmoid for probability." },
      ],
      symbols: [
        { sym: "m", meaning: "slope" },
        { sym: "b", meaning: "intercept" },
        { sym: "\\hat{y}", meaning: "predicted value" },
        { sym: "z", meaning: "linear input (e.g. m x + b)" },
      ],
      intuition: "Find the line that makes the average squared error as small as possible.",
    },
  },

  "decision-tree": {
    id: {
      formulas: [
        { tex: "G = 1 - \\sum_{c=1}^{C} p_c^2", caption: "Impuritas Gini pada sebuah node." },
        { tex: "G_{\\text{split}} = \\frac{n_L}{n} G_L + \\frac{n_R}{n} G_R", caption: "Gini berbobot setelah pemisahan (dipilih yang terkecil)." },
      ],
      symbols: [
        { sym: "p_c", meaning: "proporsi kelas c dalam node" },
        { sym: "C", meaning: "jumlah kelas" },
        { sym: "n_L, n_R", meaning: "jumlah data di cabang kiri/kanan" },
        { sym: "G_L, G_R", meaning: "Gini cabang kiri/kanan" },
      ],
      intuition: "Pilih pemisahan yang membuat tiap cabang semurni mungkin (Gini terkecil).",
    },
    en: {
      formulas: [
        { tex: "G = 1 - \\sum_{c=1}^{C} p_c^2", caption: "Gini impurity at a node." },
        { tex: "G_{\\text{split}} = \\frac{n_L}{n} G_L + \\frac{n_R}{n} G_R", caption: "Weighted Gini after a split (pick the smallest)." },
      ],
      symbols: [
        { sym: "p_c", meaning: "proportion of class c in the node" },
        { sym: "C", meaning: "number of classes" },
        { sym: "n_L, n_R", meaning: "count in the left/right branch" },
        { sym: "G_L, G_R", meaning: "Gini of the left/right branch" },
      ],
      intuition: "Choose the split that makes each branch as pure as possible (lowest Gini).",
    },
  },

  "naive-bayes": {
    id: {
      formulas: [
        { tex: "P(c \\mid x) = \\frac{P(c)\\, P(x \\mid c)}{P(x)}", caption: "Teorema Bayes." },
        { tex: "\\hat{c} = \\arg\\max_{c}\\; P(c) \\prod_{i=1}^{n} P(x_i \\mid c)", caption: "Prediksi: asumsi fitur independen (naif)." },
      ],
      symbols: [
        { sym: "P(c)", meaning: "peluang awal (prior) kelas c" },
        { sym: "P(x_i \\mid c)", meaning: "peluang fitur i jika kelas c" },
        { sym: "\\hat{c}", meaning: "kelas dengan probabilitas tertinggi" },
        { sym: "\\prod", meaning: "perkalian semua fitur" },
      ],
      intuition: "Gabungkan bukti tiap fitur dengan aturan Bayes, pilih kelas paling mungkin.",
    },
    en: {
      formulas: [
        { tex: "P(c \\mid x) = \\frac{P(c)\\, P(x \\mid c)}{P(x)}", caption: "Bayes' theorem." },
        { tex: "\\hat{c} = \\arg\\max_{c}\\; P(c) \\prod_{i=1}^{n} P(x_i \\mid c)", caption: "Prediction: assumes features are independent (naive)." },
      ],
      symbols: [
        { sym: "P(c)", meaning: "prior probability of class c" },
        { sym: "P(x_i \\mid c)", meaning: "likelihood of feature i given class c" },
        { sym: "\\hat{c}", meaning: "class with the highest probability" },
        { sym: "\\prod", meaning: "product over all features" },
      ],
      intuition: "Combine each feature's evidence via Bayes' rule, then pick the most likely class.",
    },
  },

  // ==================== DEEP LEARNING ====================
  "neural-network": {
    id: {
      formulas: [
        { tex: "a = \\phi\\!\\left( \\sum_{i} w_i x_i + b \\right)", caption: "Satu neuron: jumlah berbobot lalu fungsi aktivasi." },
        { tex: "\\mathcal{L} = -\\frac{1}{n}\\sum \\big[ y \\log \\hat{y} + (1-y)\\log(1-\\hat{y}) \\big]", caption: "Loss (cross-entropy)." },
        { tex: "w \\leftarrow w - \\eta \\frac{\\partial \\mathcal{L}}{\\partial w}", caption: "Gradient descent memperbarui bobot." },
      ],
      symbols: [
        { sym: "w_i", meaning: "bobot koneksi" },
        { sym: "b", meaning: "bias" },
        { sym: "\\phi", meaning: "fungsi aktivasi (mis. tanh)" },
        { sym: "\\eta", meaning: "learning rate (langkah belajar)" },
      ],
      intuition: "Tebak, ukur kesalahan, lalu geser bobot sedikit ke arah yang mengurangi loss.",
    },
    en: {
      formulas: [
        { tex: "a = \\phi\\!\\left( \\sum_{i} w_i x_i + b \\right)", caption: "One neuron: weighted sum then activation." },
        { tex: "\\mathcal{L} = -\\frac{1}{n}\\sum \\big[ y \\log \\hat{y} + (1-y)\\log(1-\\hat{y}) \\big]", caption: "Loss (cross-entropy)." },
        { tex: "w \\leftarrow w - \\eta \\frac{\\partial \\mathcal{L}}{\\partial w}", caption: "Gradient descent updates the weights." },
      ],
      symbols: [
        { sym: "w_i", meaning: "connection weight" },
        { sym: "b", meaning: "bias" },
        { sym: "\\phi", meaning: "activation function (e.g. tanh)" },
        { sym: "\\eta", meaning: "learning rate (step size)" },
      ],
      intuition: "Guess, measure error, then nudge weights slightly in the direction that lowers loss.",
    },
  },

  "cnn-filters": {
    id: {
      formulas: [
        { tex: "(I * K)(i,j) = \\sum_{u}\\sum_{v} I(i+u,\\, j+v)\\, K(u,v)", caption: "Operasi konvolusi 2D." },
      ],
      symbols: [
        { sym: "I", meaning: "gambar input" },
        { sym: "K", meaning: "kernel / filter" },
        { sym: "(i,j)", meaning: "posisi piksel" },
        { sym: "u,v", meaning: "offset di dalam kernel" },
      ],
      intuition: "Geser kernel kecil ke seluruh gambar; tiap posisi menghasilkan satu jumlah berbobot.",
    },
    en: {
      formulas: [
        { tex: "(I * K)(i,j) = \\sum_{u}\\sum_{v} I(i+u,\\, j+v)\\, K(u,v)", caption: "2D convolution operation." },
      ],
      symbols: [
        { sym: "I", meaning: "input image" },
        { sym: "K", meaning: "kernel / filter" },
        { sym: "(i,j)", meaning: "pixel position" },
        { sym: "u,v", meaning: "offset within the kernel" },
      ],
      intuition: "Slide a small kernel across the whole image; each position yields one weighted sum.",
    },
  },

  "edge-detection": {
    id: {
      formulas: [
        { tex: "G_x = S_x * I, \\quad G_y = S_y * I", caption: "Gradien arah x dan y (konvolusi Sobel)." },
        { tex: "G = \\sqrt{G_x^2 + G_y^2}", caption: "Besar gradien = kekuatan tepi." },
      ],
      symbols: [
        { sym: "S_x, S_y", meaning: "kernel Sobel horizontal/vertikal" },
        { sym: "G_x, G_y", meaning: "gradien arah x/y" },
        { sym: "G", meaning: "besar gradien total" },
        { sym: "I", meaning: "gambar (grayscale)" },
      ],
      intuition: "Tepi ada di tempat kecerahan berubah tajam — yaitu gradien besar.",
    },
    en: {
      formulas: [
        { tex: "G_x = S_x * I, \\quad G_y = S_y * I", caption: "Gradients in x and y (Sobel convolution)." },
        { tex: "G = \\sqrt{G_x^2 + G_y^2}", caption: "Gradient magnitude = edge strength." },
      ],
      symbols: [
        { sym: "S_x, S_y", meaning: "horizontal/vertical Sobel kernels" },
        { sym: "G_x, G_y", meaning: "gradient in x/y direction" },
        { sym: "G", meaning: "total gradient magnitude" },
        { sym: "I", meaning: "(grayscale) image" },
      ],
      intuition: "Edges live where brightness changes sharply — i.e. where the gradient is large.",
    },
  },

  "pixel-classifier": {
    id: {
      formulas: [
        { tex: "\\text{score}(t) = \\frac{\\sum_{p} w_p \\, [\\, g_p = T^t_p \\,]}{\\sum_{p} w_p}", caption: "Kecocokan gambar dengan template tiap kelas." },
        { tex: "\\hat{t} = \\arg\\max_{t}\\; \\text{score}(t)", caption: "Prediksi = template paling cocok." },
      ],
      symbols: [
        { sym: "g_p", meaning: "nilai piksel p pada gambar" },
        { sym: "T^t_p", meaning: "piksel p pada template kelas t" },
        { sym: "w_p", meaning: "bobot piksel" },
        { sym: "[\\cdot]", meaning: "1 jika cocok, 0 jika tidak" },
      ],
      intuition: "Bandingkan pola piksel dengan tiap template; pilih yang paling mirip.",
    },
    en: {
      formulas: [
        { tex: "\\text{score}(t) = \\frac{\\sum_{p} w_p \\, [\\, g_p = T^t_p \\,]}{\\sum_{p} w_p}", caption: "Match between the drawing and each class template." },
        { tex: "\\hat{t} = \\arg\\max_{t}\\; \\text{score}(t)", caption: "Prediction = best-matching template." },
      ],
      symbols: [
        { sym: "g_p", meaning: "pixel p value in the drawing" },
        { sym: "T^t_p", meaning: "pixel p in template of class t" },
        { sym: "w_p", meaning: "pixel weight" },
        { sym: "[\\cdot]", meaning: "1 if it matches, 0 otherwise" },
      ],
      intuition: "Compare the pixel pattern to each template; pick the most similar one.",
    },
  },

  "activation-functions": {
    id: {
      formulas: [
        { tex: "\\text{ReLU}(x) = \\max(0, x)", caption: "ReLU: sederhana dan cepat." },
        { tex: "\\sigma(x) = \\frac{1}{1+e^{-x}}", caption: "Sigmoid: output di (0, 1)." },
        { tex: "\\tanh(x) = \\frac{e^{x}-e^{-x}}{e^{x}+e^{-x}}", caption: "Tanh: output di (-1, 1)." },
      ],
      symbols: [
        { sym: "x", meaning: "input ke neuron" },
        { sym: "e", meaning: "bilangan Euler ≈ 2,718" },
        { sym: "\\max", meaning: "ambil nilai terbesar" },
      ],
      intuition: "Non-linearitas inilah yang memungkinkan jaringan mempelajari pola rumit.",
    },
    en: {
      formulas: [
        { tex: "\\text{ReLU}(x) = \\max(0, x)", caption: "ReLU: simple and fast." },
        { tex: "\\sigma(x) = \\frac{1}{1+e^{-x}}", caption: "Sigmoid: output in (0, 1)." },
        { tex: "\\tanh(x) = \\frac{e^{x}-e^{-x}}{e^{x}+e^{-x}}", caption: "Tanh: output in (-1, 1)." },
      ],
      symbols: [
        { sym: "x", meaning: "input to the neuron" },
        { sym: "e", meaning: "Euler's number ≈ 2.718" },
        { sym: "\\max", meaning: "take the larger value" },
      ],
      intuition: "This non-linearity is exactly what lets a network learn complex patterns.",
    },
  },
};


// ==================== REINFORCEMENT LEARNING ====================
Object.assign(demoMath, {
  "rl-gridworld": {
    id: {
      formulas: [
        { tex: "Q(s,a) \\leftarrow Q(s,a) + \\alpha \\big[\\, r + \\gamma \\max_{a'} Q(s',a') - Q(s,a) \\,\\big]", caption: "Aturan pembaruan Q-learning." },
      ],
      symbols: [
        { sym: "Q(s,a)", meaning: "nilai aksi a pada state s" },
        { sym: "\\alpha", meaning: "learning rate" },
        { sym: "r", meaning: "reward yang diterima" },
        { sym: "\\gamma", meaning: "faktor diskon (0–1)" },
        { sym: "s'", meaning: "state berikutnya" },
      ],
      intuition: "Perbarui nilai aksi ke arah reward sekarang plus nilai terbaik masa depan.",
    },
    en: {
      formulas: [
        { tex: "Q(s,a) \\leftarrow Q(s,a) + \\alpha \\big[\\, r + \\gamma \\max_{a'} Q(s',a') - Q(s,a) \\,\\big]", caption: "Q-learning update rule." },
      ],
      symbols: [
        { sym: "Q(s,a)", meaning: "value of action a in state s" },
        { sym: "\\alpha", meaning: "learning rate" },
        { sym: "r", meaning: "reward received" },
        { sym: "\\gamma", meaning: "discount factor (0–1)" },
        { sym: "s'", meaning: "next state" },
      ],
      intuition: "Nudge the action value toward the immediate reward plus the best future value.",
    },
  },

  "multi-armed-bandit": {
    id: {
      formulas: [
        { tex: "Q_t(a) = \\frac{1}{N_t(a)} \\sum_{i=1}^{N_t(a)} r_i", caption: "Estimasi nilai = rata-rata reward mesin a." },
        { tex: "a_t = \\begin{cases} \\text{acak} & \\text{peluang } \\varepsilon \\\\ \\arg\\max_a Q_t(a) & \\text{peluang } 1-\\varepsilon \\end{cases}", caption: "Strategi ε-greedy." },
      ],
      symbols: [
        { sym: "Q_t(a)", meaning: "estimasi nilai mesin a" },
        { sym: "N_t(a)", meaning: "berapa kali mesin a ditarik" },
        { sym: "r_i", meaning: "reward pada tarikan ke-i" },
        { sym: "\\varepsilon", meaning: "peluang bereksplorasi" },
      ],
      intuition: "Kebanyakan pakai mesin terbaik, tapi sesekali coba yang lain untuk belajar.",
    },
    en: {
      formulas: [
        { tex: "Q_t(a) = \\frac{1}{N_t(a)} \\sum_{i=1}^{N_t(a)} r_i", caption: "Value estimate = average reward of arm a." },
        { tex: "a_t = \\begin{cases} \\text{random} & \\text{prob. } \\varepsilon \\\\ \\arg\\max_a Q_t(a) & \\text{prob. } 1-\\varepsilon \\end{cases}", caption: "ε-greedy strategy." },
      ],
      symbols: [
        { sym: "Q_t(a)", meaning: "value estimate of arm a" },
        { sym: "N_t(a)", meaning: "times arm a was pulled" },
        { sym: "r_i", meaning: "reward on the i-th pull" },
        { sym: "\\varepsilon", meaning: "probability of exploring" },
      ],
      intuition: "Mostly use the best arm, but occasionally try others to keep learning.",
    },
  },

  "rl-maze": {
    id: {
      formulas: [
        { tex: "V(s) = \\max_{a} \\sum_{s'} P(s' \\mid s,a)\\,\\big[\\, r + \\gamma V(s') \\,\\big]", caption: "Persamaan Bellman (value iteration)." },
        { tex: "\\pi(s) = \\arg\\max_{a} \\; \\big[\\, r + \\gamma V(s') \\,\\big]", caption: "Kebijakan optimal = aksi bernilai tertinggi." },
      ],
      symbols: [
        { sym: "V(s)", meaning: "nilai dari state s" },
        { sym: "\\gamma", meaning: "faktor diskon" },
        { sym: "\\pi(s)", meaning: "kebijakan: aksi pada state s" },
        { sym: "P(s'\\mid s,a)", meaning: "peluang transisi ke s'" },
      ],
      intuition: "Nilai menyebar mundur dari tujuan; ikuti tetangga bernilai tertinggi.",
    },
    en: {
      formulas: [
        { tex: "V(s) = \\max_{a} \\sum_{s'} P(s' \\mid s,a)\\,\\big[\\, r + \\gamma V(s') \\,\\big]", caption: "Bellman equation (value iteration)." },
        { tex: "\\pi(s) = \\arg\\max_{a} \\; \\big[\\, r + \\gamma V(s') \\,\\big]", caption: "Optimal policy = highest-value action." },
      ],
      symbols: [
        { sym: "V(s)", meaning: "value of state s" },
        { sym: "\\gamma", meaning: "discount factor" },
        { sym: "\\pi(s)", meaning: "policy: action in state s" },
        { sym: "P(s'\\mid s,a)", meaning: "probability of moving to s'" },
      ],
      intuition: "Values spread backward from the goal; follow the highest-valued neighbor.",
    },
  },

  cartpole: {
    id: {
      formulas: [
        { tex: "a = \\begin{cases} \\text{dorong kanan} & k_\\theta\\, \\theta + k_\\omega\\, \\dot{\\theta} > 0 \\\\ \\text{dorong kiri} & \\text{selain itu} \\end{cases}", caption: "Kebijakan kontrol linear sederhana." },
        { tex: "R = \\sum_{t} 1 \\quad \\text{(selama tiang tegak)}", caption: "Reward = jumlah langkah bertahan." },
      ],
      symbols: [
        { sym: "\\theta", meaning: "sudut kemiringan tiang" },
        { sym: "\\dot{\\theta}", meaning: "kecepatan sudut" },
        { sym: "k_\\theta, k_\\omega", meaning: "bobot policy (yang disetel)" },
        { sym: "R", meaning: "total reward" },
      ],
      intuition: "Dorong kereta ke arah yang mengoreksi kemiringan; makin lama tegak, makin besar reward.",
    },
    en: {
      formulas: [
        { tex: "a = \\begin{cases} \\text{push right} & k_\\theta\\, \\theta + k_\\omega\\, \\dot{\\theta} > 0 \\\\ \\text{push left} & \\text{otherwise} \\end{cases}", caption: "A simple linear control policy." },
        { tex: "R = \\sum_{t} 1 \\quad \\text{(while the pole stays up)}", caption: "Reward = number of steps balanced." },
      ],
      symbols: [
        { sym: "\\theta", meaning: "pole tilt angle" },
        { sym: "\\dot{\\theta}", meaning: "angular velocity" },
        { sym: "k_\\theta, k_\\omega", meaning: "policy weights (tuned)" },
        { sym: "R", meaning: "total reward" },
      ],
      intuition: "Push the cart to correct the tilt; the longer it stays up, the higher the reward.",
    },
  },

  "explore-exploit": {
    id: {
      formulas: [
        { tex: "a_t = \\begin{cases} \\text{acak} & \\text{peluang } \\varepsilon \\\\ \\arg\\max_a Q_t(a) & \\text{peluang } 1-\\varepsilon \\end{cases}", caption: "ε-greedy: parameter tunggal yang mengatur keseimbangan." },
        { tex: "\\text{regret} = \\sum_{t} \\big( Q(a^*) - Q(a_t) \\big)", caption: "Regret: kerugian akibat tak selalu memilih yang terbaik." },
      ],
      symbols: [
        { sym: "\\varepsilon", meaning: "peluang eksplorasi" },
        { sym: "a^*", meaning: "aksi terbaik sesungguhnya" },
        { sym: "Q_t(a)", meaning: "estimasi nilai aksi a" },
      ],
      intuition: "ε kecil = cepat tapi bisa terjebak; ε besar = boros. Ada titik seimbang.",
    },
    en: {
      formulas: [
        { tex: "a_t = \\begin{cases} \\text{random} & \\text{prob. } \\varepsilon \\\\ \\arg\\max_a Q_t(a) & \\text{prob. } 1-\\varepsilon \\end{cases}", caption: "ε-greedy: a single knob for the balance." },
        { tex: "\\text{regret} = \\sum_{t} \\big( Q(a^*) - Q(a_t) \\big)", caption: "Regret: the loss from not always choosing the best." },
      ],
      symbols: [
        { sym: "\\varepsilon", meaning: "exploration probability" },
        { sym: "a^*", meaning: "the truly best action" },
        { sym: "Q_t(a)", meaning: "value estimate of action a" },
      ],
      intuition: "Small ε = fast but can get stuck; large ε = wasteful. There's a sweet spot.",
    },
  },

  // ==================== LLM & NLP ====================
  "sentiment-naive-bayes": {
    id: {
      formulas: [
        { tex: "\\hat{c} = \\arg\\max_{c \\in \\{+,-\\}} P(c) \\prod_{w \\in d} P(w \\mid c)", caption: "Klasifikasi sentimen dengan Naive Bayes." },
        { tex: "P(w \\mid c) = \\frac{\\text{count}(w, c) + 1}{\\sum_{w'} \\text{count}(w', c) + |V|}", caption: "Estimasi kata (Laplace smoothing)." },
      ],
      symbols: [
        { sym: "d", meaning: "dokumen (kumpulan kata)" },
        { sym: "c", meaning: "kelas: positif / negatif" },
        { sym: "|V|", meaning: "ukuran kosakata" },
        { sym: "\\text{count}(w,c)", meaning: "frekuensi kata w di kelas c" },
      ],
      intuition: "Jumlahkan bukti tiap kata; kelas dengan peluang terbesar menang.",
    },
    en: {
      formulas: [
        { tex: "\\hat{c} = \\arg\\max_{c \\in \\{+,-\\}} P(c) \\prod_{w \\in d} P(w \\mid c)", caption: "Sentiment classification with Naive Bayes." },
        { tex: "P(w \\mid c) = \\frac{\\text{count}(w, c) + 1}{\\sum_{w'} \\text{count}(w', c) + |V|}", caption: "Word likelihood (Laplace smoothing)." },
      ],
      symbols: [
        { sym: "d", meaning: "document (bag of words)" },
        { sym: "c", meaning: "class: positive / negative" },
        { sym: "|V|", meaning: "vocabulary size" },
        { sym: "\\text{count}(w,c)", meaning: "frequency of word w in class c" },
      ],
      intuition: "Sum each word's evidence; the class with the highest probability wins.",
    },
  },

  tfidf: {
    id: {
      formulas: [
        { tex: "\\text{tf}(w,d) = \\frac{\\text{count}(w,d)}{|d|}", caption: "Term Frequency: seberapa sering kata di dokumen." },
        { tex: "\\text{idf}(w) = \\log \\frac{N}{\\text{df}(w)}", caption: "Inverse Document Frequency: seberapa langka kata." },
        { tex: "\\text{tf-idf}(w,d) = \\text{tf}(w,d) \\times \\text{idf}(w)", caption: "Skor akhir." },
      ],
      symbols: [
        { sym: "N", meaning: "jumlah dokumen" },
        { sym: "\\text{df}(w)", meaning: "jumlah dokumen yang memuat w" },
        { sym: "|d|", meaning: "panjang dokumen" },
      ],
      intuition: "Kata bernilai tinggi = sering di satu dokumen tapi langka di seluruh koleksi.",
    },
    en: {
      formulas: [
        { tex: "\\text{tf}(w,d) = \\frac{\\text{count}(w,d)}{|d|}", caption: "Term Frequency: how often a word is in a doc." },
        { tex: "\\text{idf}(w) = \\log \\frac{N}{\\text{df}(w)}", caption: "Inverse Document Frequency: how rare a word is." },
        { tex: "\\text{tf-idf}(w,d) = \\text{tf}(w,d) \\times \\text{idf}(w)", caption: "Final score." },
      ],
      symbols: [
        { sym: "N", meaning: "number of documents" },
        { sym: "\\text{df}(w)", meaning: "documents containing w" },
        { sym: "|d|", meaning: "document length" },
      ],
      intuition: "High score = frequent in one document but rare across the whole collection.",
    },
  },

  tokenization: {
    id: {
      formulas: [
        { tex: "\\text{text} \\;\\longrightarrow\\; [t_1, t_2, \\ldots, t_m]", caption: "Teks dipecah menjadi urutan token." },
        { tex: "t_i \\;\\longmapsto\\; \\text{id}_i \\in \\{1, \\ldots, |V|\\}", caption: "Tiap token dipetakan ke sebuah ID angka." },
      ],
      symbols: [
        { sym: "t_i", meaning: "token ke-i (sering sub-kata)" },
        { sym: "m", meaning: "jumlah token" },
        { sym: "|V|", meaning: "ukuran kosakata model" },
      ],
      intuition: "Model tidak melihat huruf/kata mentah — hanya urutan ID token.",
    },
    en: {
      formulas: [
        { tex: "\\text{text} \\;\\longrightarrow\\; [t_1, t_2, \\ldots, t_m]", caption: "Text is split into a sequence of tokens." },
        { tex: "t_i \\;\\longmapsto\\; \\text{id}_i \\in \\{1, \\ldots, |V|\\}", caption: "Each token maps to a numeric ID." },
      ],
      symbols: [
        { sym: "t_i", meaning: "the i-th token (often a sub-word)" },
        { sym: "m", meaning: "number of tokens" },
        { sym: "|V|", meaning: "model's vocabulary size" },
      ],
      intuition: "The model never sees raw letters/words — only a sequence of token IDs.",
    },
  },

  "word-embeddings": {
    id: {
      formulas: [
        { tex: "w \\;\\longmapsto\\; \\mathbf{v}_w \\in \\mathbb{R}^{d}", caption: "Kata dipetakan ke vektor berdimensi d." },
        { tex: "\\text{sim}(a,b) = \\frac{\\mathbf{v}_a \\cdot \\mathbf{v}_b}{\\lVert \\mathbf{v}_a \\rVert \\, \\lVert \\mathbf{v}_b \\rVert}", caption: "Kemiripan kosinus antar kata." },
      ],
      symbols: [
        { sym: "\\mathbf{v}_w", meaning: "vektor embedding kata w" },
        { sym: "d", meaning: "dimensi embedding" },
        { sym: "\\cdot", meaning: "hasil kali titik (dot product)" },
      ],
      intuition: "Makin kecil sudut antar vektor, makin mirip makna kedua kata.",
    },
    en: {
      formulas: [
        { tex: "w \\;\\longmapsto\\; \\mathbf{v}_w \\in \\mathbb{R}^{d}", caption: "A word maps to a d-dimensional vector." },
        { tex: "\\text{sim}(a,b) = \\frac{\\mathbf{v}_a \\cdot \\mathbf{v}_b}{\\lVert \\mathbf{v}_a \\rVert \\, \\lVert \\mathbf{v}_b \\rVert}", caption: "Cosine similarity between words." },
      ],
      symbols: [
        { sym: "\\mathbf{v}_w", meaning: "embedding vector of word w" },
        { sym: "d", meaning: "embedding dimension" },
        { sym: "\\cdot", meaning: "dot product" },
      ],
      intuition: "The smaller the angle between vectors, the more similar the two words' meanings.",
    },
  },

  attention: {
    id: {
      formulas: [
        { tex: "\\text{Attention}(Q,K,V) = \\text{softmax}\\!\\left( \\frac{Q K^{\\top}}{\\sqrt{d_k}} \\right) V", caption: "Scaled dot-product attention (inti Transformer)." },
        { tex: "\\text{softmax}(z)_i = \\frac{e^{z_i}}{\\sum_j e^{z_j}}", caption: "Softmax menormalkan skor jadi bobot (jumlah = 1)." },
      ],
      symbols: [
        { sym: "Q, K, V", meaning: "query, key, value (dari tiap token)" },
        { sym: "d_k", meaning: "dimensi key (untuk penskalaan)" },
        { sym: "K^{\\top}", meaning: "transpos matriks key" },
      ],
      intuition: "Kecocokan query–key menentukan seberapa besar tiap kata 'memperhatikan' kata lain.",
    },
    en: {
      formulas: [
        { tex: "\\text{Attention}(Q,K,V) = \\text{softmax}\\!\\left( \\frac{Q K^{\\top}}{\\sqrt{d_k}} \\right) V", caption: "Scaled dot-product attention (heart of the Transformer)." },
        { tex: "\\text{softmax}(z)_i = \\frac{e^{z_i}}{\\sum_j e^{z_j}}", caption: "Softmax turns scores into weights (summing to 1)." },
      ],
      symbols: [
        { sym: "Q, K, V", meaning: "query, key, value (from each token)" },
        { sym: "d_k", meaning: "key dimension (for scaling)" },
        { sym: "K^{\\top}", meaning: "transpose of the key matrix" },
      ],
      intuition: "The query–key match decides how much each word 'attends' to the others.",
    },
  },
});

// ==================== AI OVERVIEW: DATA DIMENSIONS ====================
Object.assign(demoMath, {
  dimensions: {
    id: {
      formulas: [
        { tex: "\\mathbf{x} = (x_1, x_2, \\ldots, x_d) \\in \\mathbb{R}^{d}", caption: "Sebuah data adalah vektor dengan d fitur (dimensi)." },
        { tex: "\\hat{y} = w_1 x_1 + w_2 x_2 + \\cdots + w_d x_d + b", caption: "Model LINEAR: garis/bidang di ruang d-dimensi." },
        { tex: "\\mathbf{z} = W \\mathbf{x}, \\quad \\mathbf{z} \\in \\mathbb{R}^{k}, \\; k \\ll d", caption: "Reduksi dimensi (mis. PCA): proyeksi d → k dimensi." },
      ],
      symbols: [
        { sym: "d", meaning: "jumlah fitur / dimensi data" },
        { sym: "\\mathbf{x}", meaning: "vektor fitur satu data" },
        { sym: "w_i, b", meaning: "bobot & bias model linear" },
        { sym: "k", meaning: "dimensi hasil reduksi (k jauh lebih kecil dari d)" },
      ],
      intuition: "Tiap fitur menambah satu dimensi. Model linear = bidang lurus; jika data non-linear, bidang lurus gagal. Data berdimensi tinggi diproyeksikan (PCA) ke 2D/3D agar bisa dilihat & efisien.",
    },
    en: {
      formulas: [
        { tex: "\\mathbf{x} = (x_1, x_2, \\ldots, x_d) \\in \\mathbb{R}^{d}", caption: "A data point is a vector with d features (dimensions)." },
        { tex: "\\hat{y} = w_1 x_1 + w_2 x_2 + \\cdots + w_d x_d + b", caption: "A LINEAR model: a line/plane in d-dimensional space." },
        { tex: "\\mathbf{z} = W \\mathbf{x}, \\quad \\mathbf{z} \\in \\mathbb{R}^{k}, \\; k \\ll d", caption: "Dimensionality reduction (e.g. PCA): project d → k dimensions." },
      ],
      symbols: [
        { sym: "d", meaning: "number of features / data dimensions" },
        { sym: "\\mathbf{x}", meaning: "one data point's feature vector" },
        { sym: "w_i, b", meaning: "linear model's weights & bias" },
        { sym: "k", meaning: "reduced dimension (k much smaller than d)" },
      ],
      intuition: "Each feature adds a dimension. A linear model = a flat boundary; if data is non-linear, a flat boundary fails. High-dimensional data is projected (PCA) to 2D/3D to be seen & computed efficiently.",
    },
  },

  // ==================== NEW DEMOS (Tier 1–3) ====================
  "next-token": {
    id: {
      formulas: [
        { tex: "P(w_t \\mid w_{t-2}, w_{t-1}) = \\frac{\\text{count}(w_{t-2}, w_{t-1}, w_t)}{\\text{count}(w_{t-2}, w_{t-1})}", caption: "Peluang kata berikutnya (model trigram)." },
        { tex: "P_T(w_i) = \\frac{\\exp(\\log z_i / T)}{\\sum_j \\exp(\\log z_j / T)}", caption: "Softmax dengan temperature T menata ulang distribusi." },
      ],
      symbols: [
        { sym: "w_t", meaning: "kata (token) ke-t" },
        { sym: "z_i", meaning: "skor/hitungan untuk kandidat kata ke-i" },
        { sym: "T", meaning: "temperature (T<1 fokus, T>1 kreatif)" },
      ],
      intuition: "Prediksi kata berikutnya dari konteks terakhir; temperature mengatur seberapa 'berani' model memilih kata jarang.",
    },
    en: {
      formulas: [
        { tex: "P(w_t \\mid w_{t-2}, w_{t-1}) = \\frac{\\text{count}(w_{t-2}, w_{t-1}, w_t)}{\\text{count}(w_{t-2}, w_{t-1})}", caption: "Next-word probability (trigram model)." },
        { tex: "P_T(w_i) = \\frac{\\exp(\\log z_i / T)}{\\sum_j \\exp(\\log z_j / T)}", caption: "Softmax with temperature T reshapes the distribution." },
      ],
      symbols: [
        { sym: "w_t", meaning: "the t-th word (token)" },
        { sym: "z_i", meaning: "the score/count for candidate word i" },
        { sym: "T", meaning: "temperature (T<1 focused, T>1 creative)" },
      ],
      intuition: "Predict the next word from recent context; temperature controls how 'boldly' the model picks rarer words.",
    },
  },

  ner: {
    id: {
      formulas: [
        { tex: "\\hat{y}_t = \\operatorname*{arg\\,max}_{y} \\; P(y \\mid w_{1:n}, t)", caption: "Label entitas terbaik untuk token ke-t diberi seluruh kalimat." },
        { tex: "\\text{tag} \\in \\{\\text{PER}, \\text{LOC}, \\text{ORG}, \\text{DATE}, \\text{MONEY}, O\\}", caption: "Himpunan label (O = bukan entitas)." },
      ],
      symbols: [
        { sym: "w_{1:n}", meaning: "seluruh kata dalam kalimat (konteks)" },
        { sym: "y", meaning: "label entitas kandidat" },
        { sym: "\\hat{y}_t", meaning: "label terpilih untuk token ke-t" },
      ],
      intuition: "Tiap token diberi label jenis entitas; konteks sekitarnya (bukan hanya kata itu) menentukan labelnya.",
    },
    en: {
      formulas: [
        { tex: "\\hat{y}_t = \\operatorname*{arg\\,max}_{y} \\; P(y \\mid w_{1:n}, t)", caption: "Best entity label for token t given the whole sentence." },
        { tex: "\\text{tag} \\in \\{\\text{PER}, \\text{LOC}, \\text{ORG}, \\text{DATE}, \\text{MONEY}, O\\}", caption: "The label set (O = not an entity)." },
      ],
      symbols: [
        { sym: "w_{1:n}", meaning: "all words in the sentence (context)" },
        { sym: "y", meaning: "a candidate entity label" },
        { sym: "\\hat{y}_t", meaning: "the chosen label for token t" },
      ],
      intuition: "Each token gets an entity-type label; the surrounding context (not just the word) decides the label.",
    },
  },

  "latent-space": {
    id: {
      formulas: [
        { tex: "\\hat{x} = g_\\theta(z), \\quad z \\in \\mathbb{R}^d", caption: "Decoder g memetakan vektor laten z ke output." },
        { tex: "z \\sim \\mathcal{N}(0, I)", caption: "Sampel z diambil dari distribusi (mis. normal baku)." },
        { tex: "z_\\alpha = (1-\\alpha)\\,z_a + \\alpha\\,z_b", caption: "Interpolasi laten menghasilkan morphing mulus." },
      ],
      symbols: [
        { sym: "z", meaning: "vektor laten (kode ringkas)" },
        { sym: "d", meaning: "dimensi ruang laten" },
        { sym: "g_\\theta", meaning: "decoder dengan parameter θ" },
        { sym: "\\alpha", meaning: "faktor interpolasi (0..1)" },
      ],
      intuition: "Decoder mengubah titik laten kecil menjadi output; titik berdekatan → output mirip, sehingga interpolasi memberi morphing mulus.",
    },
    en: {
      formulas: [
        { tex: "\\hat{x} = g_\\theta(z), \\quad z \\in \\mathbb{R}^d", caption: "A decoder g maps a latent vector z to an output." },
        { tex: "z \\sim \\mathcal{N}(0, I)", caption: "Samples z are drawn from a distribution (e.g. standard normal)." },
        { tex: "z_\\alpha = (1-\\alpha)\\,z_a + \\alpha\\,z_b", caption: "Latent interpolation yields smooth morphing." },
      ],
      symbols: [
        { sym: "z", meaning: "latent vector (compact code)" },
        { sym: "d", meaning: "dimension of the latent space" },
        { sym: "g_\\theta", meaning: "decoder with parameters θ" },
        { sym: "\\alpha", meaning: "interpolation factor (0..1)" },
      ],
      intuition: "The decoder turns a small latent point into an output; nearby points → similar outputs, so interpolating gives smooth morphing.",
    },
  },

  "speech-spectrogram": {
    id: {
      formulas: [
        { tex: "X(f, t) = \\left| \\sum_{n} x[n]\\, w[n - t]\\, e^{-j 2\\pi f n} \\right|", caption: "STFT: kekuatan frekuensi f pada waktu t (inti spektrogram)." },
        { tex: "S_{\\text{dB}} = 20 \\log_{10} |X(f,t)|", caption: "Besaran diubah ke desibel untuk ditampilkan sebagai warna." },
      ],
      symbols: [
        { sym: "x[n]", meaning: "sampel sinyal suara" },
        { sym: "w[\\cdot]", meaning: "jendela (window) analisis" },
        { sym: "f, t", meaning: "frekuensi dan waktu" },
      ],
      intuition: "Suara dipotong per jendela waktu lalu di-FFT; hasilnya 'gambar' frekuensi × waktu yang bisa diproses model seperti citra.",
    },
    en: {
      formulas: [
        { tex: "X(f, t) = \\left| \\sum_{n} x[n]\\, w[n - t]\\, e^{-j 2\\pi f n} \\right|", caption: "STFT: strength of frequency f at time t (the spectrogram core)." },
        { tex: "S_{\\text{dB}} = 20 \\log_{10} |X(f,t)|", caption: "Magnitudes are converted to decibels to show as color." },
      ],
      symbols: [
        { sym: "x[n]", meaning: "audio signal samples" },
        { sym: "w[\\cdot]", meaning: "the analysis window" },
        { sym: "f, t", meaning: "frequency and time" },
      ],
      intuition: "Sound is cut into time windows then FFT'd; the result is an image of frequency × time that models process like a picture.",
    },
  },

  "gradient-descent": {
    id: {
      formulas: [
        { tex: "x_{t+1} = x_t - \\alpha \\, \\nabla L(x_t)", caption: "Aturan pembaruan gradient descent." },
        { tex: "\\nabla L(x) = \\frac{\\partial L}{\\partial x}", caption: "Gradien = kemiringan loss (arah naik tercuram)." },
      ],
      symbols: [
        { sym: "x_t", meaning: "parameter pada langkah ke-t" },
        { sym: "\\alpha", meaning: "learning rate (besar langkah)" },
        { sym: "L(x)", meaning: "fungsi loss (kesalahan)" },
        { sym: "\\nabla L", meaning: "gradien loss" },
      ],
      intuition: "Melangkah berlawanan arah gradien untuk menurunkan loss; α terlalu besar → osilasi/divergen, terlalu kecil → lambat.",
    },
    en: {
      formulas: [
        { tex: "x_{t+1} = x_t - \\alpha \\, \\nabla L(x_t)", caption: "The gradient descent update rule." },
        { tex: "\\nabla L(x) = \\frac{\\partial L}{\\partial x}", caption: "The gradient = slope of the loss (steepest-ascent direction)." },
      ],
      symbols: [
        { sym: "x_t", meaning: "the parameter at step t" },
        { sym: "\\alpha", meaning: "learning rate (step size)" },
        { sym: "L(x)", meaning: "the loss (error) function" },
        { sym: "\\nabla L", meaning: "the gradient of the loss" },
      ],
      intuition: "Step opposite the gradient to lower the loss; α too large → oscillate/diverge, too small → slow.",
    },
  },

  "roc-threshold": {
    id: {
      formulas: [
        { tex: "\\text{TPR} = \\frac{TP}{TP + FN}, \\quad \\text{FPR} = \\frac{FP}{FP + TN}", caption: "Sumbu kurva ROC: true-positive rate vs false-positive rate." },
        { tex: "\\text{AUC} = \\int_0^1 \\text{TPR}\\,(\\text{FPR})\\; d(\\text{FPR})", caption: "AUC = luas di bawah kurva ROC (1=sempurna, 0.5=acak)." },
        { tex: "\\hat{y} = \\mathbb{1}[\\, s \\ge \\tau \\,]", caption: "Prediksi positif bila skor s melewati ambang τ." },
      ],
      symbols: [
        { sym: "s", meaning: "skor keluaran pengklasifikasi" },
        { sym: "\\tau", meaning: "ambang keputusan (threshold)" },
        { sym: "TP, FP, FN, TN", meaning: "sel confusion matrix" },
      ],
      intuition: "Menggeser ambang menukar precision dengan recall; ROC/AUC merangkum performa di semua ambang.",
    },
    en: {
      formulas: [
        { tex: "\\text{TPR} = \\frac{TP}{TP + FN}, \\quad \\text{FPR} = \\frac{FP}{FP + TN}", caption: "ROC axes: true-positive rate vs false-positive rate." },
        { tex: "\\text{AUC} = \\int_0^1 \\text{TPR}\\,(\\text{FPR})\\; d(\\text{FPR})", caption: "AUC = area under the ROC curve (1=perfect, 0.5=random)." },
        { tex: "\\hat{y} = \\mathbb{1}[\\, s \\ge \\tau \\,]", caption: "Predict positive when the score s crosses threshold τ." },
      ],
      symbols: [
        { sym: "s", meaning: "the classifier's output score" },
        { sym: "\\tau", meaning: "the decision threshold" },
        { sym: "TP, FP, FN, TN", meaning: "confusion-matrix cells" },
      ],
      intuition: "Moving the threshold trades precision for recall; ROC/AUC summarize performance across all thresholds.",
    },
  },

  "random-forest": {
    id: {
      formulas: [
        { tex: "\\hat{y} = \\operatorname*{majority}\\{\\, T_b(x) : b = 1 \\dots B \\,\\}", caption: "Prediksi hutan = suara terbanyak dari B pohon." },
        { tex: "G = 1 - \\sum_{c} p_c^2", caption: "Impuritas Gini — dipakai memilih split tiap pohon." },
      ],
      symbols: [
        { sym: "T_b", meaning: "pohon ke-b (dilatih pada sampel bootstrap)" },
        { sym: "B", meaning: "jumlah pohon dalam hutan" },
        { sym: "p_c", meaning: "proporsi kelas c di sebuah simpul" },
      ],
      intuition: "Banyak pohon acak yang 'salah dengan cara berbeda'; voting membuat kesalahan acak saling meniadakan (bagging).",
    },
    en: {
      formulas: [
        { tex: "\\hat{y} = \\operatorname*{majority}\\{\\, T_b(x) : b = 1 \\dots B \\,\\}", caption: "Forest prediction = majority vote of B trees." },
        { tex: "G = 1 - \\sum_{c} p_c^2", caption: "Gini impurity — used to pick each tree's splits." },
      ],
      symbols: [
        { sym: "T_b", meaning: "the b-th tree (trained on a bootstrap sample)" },
        { sym: "B", meaning: "the number of trees in the forest" },
        { sym: "p_c", meaning: "proportion of class c at a node" },
      ],
      intuition: "Many random trees that are 'wrong in different ways'; voting makes their random errors cancel out (bagging).",
    },
  },

  "rag-chatbot": {
    id: {
      formulas: [
        { tex: "\\text{tfidf}(t, d) = \\text{tf}(t, d) \\cdot \\log\\frac{N}{\\text{df}(t)}", caption: "Bobot kata: sering di dokumen tapi langka di koleksi." },
        { tex: "\\text{sim}(q, d) = \\frac{q \\cdot d}{\\lVert q \\rVert\\, \\lVert d \\rVert}", caption: "Cosine similarity antara pertanyaan dan potongan." },
        { tex: "\\text{answer} = \\text{generate}\\big(q, \\; \\text{top-}k\\,\\text{retrieve}(q)\\big)", caption: "Jawaban dibuat dari k potongan paling relevan." },
      ],
      symbols: [
        { sym: "q, d", meaning: "vektor pertanyaan dan dokumen/potongan" },
        { sym: "N", meaning: "jumlah dokumen/potongan" },
        { sym: "\\text{df}(t)", meaning: "jumlah dokumen yang memuat kata t" },
        { sym: "k", meaning: "banyak potongan yang diambil" },
      ],
      intuition: "Ambil potongan termirip dengan pertanyaan, lalu susun jawaban DARI potongan itu — mengurangi halusinasi & memberi sumber.",
    },
    en: {
      formulas: [
        { tex: "\\text{tfidf}(t, d) = \\text{tf}(t, d) \\cdot \\log\\frac{N}{\\text{df}(t)}", caption: "Word weight: frequent in a doc but rare across the collection." },
        { tex: "\\text{sim}(q, d) = \\frac{q \\cdot d}{\\lVert q \\rVert\\, \\lVert d \\rVert}", caption: "Cosine similarity between the question and a chunk." },
        { tex: "\\text{answer} = \\text{generate}\\big(q, \\; \\text{top-}k\\,\\text{retrieve}(q)\\big)", caption: "The answer is built from the k most relevant chunks." },
      ],
      symbols: [
        { sym: "q, d", meaning: "question and document/chunk vectors" },
        { sym: "N", meaning: "number of documents/chunks" },
        { sym: "\\text{df}(t)", meaning: "number of docs containing word t" },
        { sym: "k", meaning: "number of chunks retrieved" },
      ],
      intuition: "Retrieve the chunks most similar to the question, then compose the answer FROM them — reducing hallucination & giving sources.",
    },
  },

  "cnn-filter-image": {
    id: {
      formulas: [
        { tex: "(I * K)(x, y) = \\sum_{i=-1}^{1} \\sum_{j=-1}^{1} I(x+i,\\, y+j)\\, K(i, j)", caption: "Konvolusi 2D: kernel K digeser ke seluruh gambar I." },
        { tex: "K_{\\text{Sobel}_x} = \\begin{bmatrix} -1 & 0 & 1 \\\\ -2 & 0 & 2 \\\\ -1 & 0 & 1 \\end{bmatrix}", caption: "Contoh kernel deteksi tepi vertikal (Sobel X)." },
      ],
      symbols: [
        { sym: "I", meaning: "gambar input (intensitas piksel)" },
        { sym: "K", meaning: "kernel/filter konvolusi" },
        { sym: "(x, y)", meaning: "posisi piksel" },
      ],
      intuition: "Tiap piksel keluaran = jumlah berbobot tetangganya; kernel menentukan fitur yang ditonjolkan. CNN BELAJAR kernel ini.",
    },
    en: {
      formulas: [
        { tex: "(I * K)(x, y) = \\sum_{i=-1}^{1} \\sum_{j=-1}^{1} I(x+i,\\, y+j)\\, K(i, j)", caption: "2D convolution: kernel K slides across image I." },
        { tex: "K_{\\text{Sobel}_x} = \\begin{bmatrix} -1 & 0 & 1 \\\\ -2 & 0 & 2 \\\\ -1 & 0 & 1 \\end{bmatrix}", caption: "Example vertical edge-detection kernel (Sobel X)." },
      ],
      symbols: [
        { sym: "I", meaning: "the input image (pixel intensities)" },
        { sym: "K", meaning: "the convolution kernel/filter" },
        { sym: "(x, y)", meaning: "a pixel position" },
      ],
      intuition: "Each output pixel = a weighted sum of its neighbors; the kernel sets which feature is emphasized. A CNN LEARNS these kernels.",
    },
  },

  "qlearning-train": {
    id: {
      formulas: [
        { tex: "Q(s,a) \\leftarrow Q(s,a) + \\alpha\\big[r + \\gamma \\max_{a'} Q(s',a') - Q(s,a)\\big]", caption: "Aturan pembaruan Q-learning." },
        { tex: "\\pi(s) = \\operatorname*{arg\\,max}_{a} Q(s, a)", caption: "Kebijakan: pilih aksi dengan nilai Q tertinggi." },
      ],
      symbols: [
        { sym: "Q(s,a)", meaning: "nilai aksi a di state s" },
        { sym: "\\alpha", meaning: "learning rate" },
        { sym: "\\gamma", meaning: "faktor diskon (pentingnya reward masa depan)" },
        { sym: "r", meaning: "reward langsung" },
        { sym: "s'", meaning: "state berikutnya" },
      ],
      intuition: "Nilai menyebar mundur dari tujuan; lewat banyak episode coba-coba, agen menemukan jalur ber-reward tertinggi.",
    },
    en: {
      formulas: [
        { tex: "Q(s,a) \\leftarrow Q(s,a) + \\alpha\\big[r + \\gamma \\max_{a'} Q(s',a') - Q(s,a)\\big]", caption: "The Q-learning update rule." },
        { tex: "\\pi(s) = \\operatorname*{arg\\,max}_{a} Q(s, a)", caption: "The policy: pick the action with the highest Q-value." },
      ],
      symbols: [
        { sym: "Q(s,a)", meaning: "value of action a in state s" },
        { sym: "\\alpha", meaning: "learning rate" },
        { sym: "\\gamma", meaning: "discount factor (how much future reward matters)" },
        { sym: "r", meaning: "immediate reward" },
        { sym: "s'", meaning: "the next state" },
      ],
      intuition: "Value propagates backward from the goal; over many trial-and-error episodes, the agent finds the highest-reward path.",
    },
  },
});

// ==================== DIMENSIONALITY REDUCTION + MORE ML ====================
Object.assign(demoMath, {
  svm: {
    id: {
      formulas: [
        { tex: "\\min_{\\mathbf{w}, b} \\tfrac{1}{2}\\lVert \\mathbf{w} \\rVert^2 \\quad \\text{s.t. } y_i(\\mathbf{w}^\\top \\mathbf{x}_i + b) \\ge 1", caption: "Maksimalkan margin = minimalkan \\lVert w \\rVert." },
        { tex: "\\text{margin} = \\dfrac{2}{\\lVert \\mathbf{w} \\rVert}", caption: "Lebar margin berbanding terbalik dengan panjang w." },
        { tex: "K(\\mathbf{x}_i, \\mathbf{x}_j) = \\exp\\!\\left(-\\gamma \\lVert \\mathbf{x}_i - \\mathbf{x}_j \\rVert^2\\right)", caption: "Kernel RBF untuk data non-linear (kernel trick)." },
      ],
      symbols: [
        { sym: "\\mathbf{w}", meaning: "vektor bobot (arah garis pemisah)" },
        { sym: "b", meaning: "bias (geseran garis)" },
        { sym: "y_i", meaning: "label kelas (+1 atau -1)" },
        { sym: "\\gamma", meaning: "parameter lebar kernel RBF" },
      ],
      intuition: "Cari garis pemisah dengan jarak terlebar ke titik terdekat; hanya support vector yang menentukannya.",
    },
    en: {
      formulas: [
        { tex: "\\min_{\\mathbf{w}, b} \\tfrac{1}{2}\\lVert \\mathbf{w} \\rVert^2 \\quad \\text{s.t. } y_i(\\mathbf{w}^\\top \\mathbf{x}_i + b) \\ge 1", caption: "Maximize the margin = minimize \\lVert w \\rVert." },
        { tex: "\\text{margin} = \\dfrac{2}{\\lVert \\mathbf{w} \\rVert}", caption: "The margin width is inversely proportional to \\lVert w \\rVert." },
        { tex: "K(\\mathbf{x}_i, \\mathbf{x}_j) = \\exp\\!\\left(-\\gamma \\lVert \\mathbf{x}_i - \\mathbf{x}_j \\rVert^2\\right)", caption: "RBF kernel for non-linear data (the kernel trick)." },
      ],
      symbols: [
        { sym: "\\mathbf{w}", meaning: "weight vector (direction of the separating line)" },
        { sym: "b", meaning: "bias (shifts the line)" },
        { sym: "y_i", meaning: "class label (+1 or -1)" },
        { sym: "\\gamma", meaning: "RBF kernel width parameter" },
      ],
      intuition: "Find the separator with the widest distance to the nearest points; only the support vectors define it.",
    },
  },

  pca: {
    id: {
      formulas: [
        { tex: "\\Sigma = \\frac{1}{n}\\sum_{i=1}^{n} (\\mathbf{x}_i - \\bar{\\mathbf{x}})(\\mathbf{x}_i - \\bar{\\mathbf{x}})^\\top", caption: "Matriks kovarians data (yang dipusatkan)." },
        { tex: "\\Sigma \\mathbf{v}_k = \\lambda_k \\mathbf{v}_k", caption: "Vektor eigen v_k = komponen utama; \\lambda_k = variansnya." },
        { tex: "\\mathbf{z} = W_k^\\top (\\mathbf{x} - \\bar{\\mathbf{x}}), \\quad W_k = [\\mathbf{v}_1 \\cdots \\mathbf{v}_k]", caption: "Proyeksi ke k komponen teratas (d → k)." },
        { tex: "\\text{varians dijelaskan} = \\dfrac{\\lambda_1 + \\cdots + \\lambda_k}{\\sum_j \\lambda_j}", caption: "Proporsi informasi yang dipertahankan." },
      ],
      symbols: [
        { sym: "\\Sigma", meaning: "matriks kovarians antar-fitur" },
        { sym: "\\mathbf{v}_k", meaning: "komponen utama ke-k (arah)" },
        { sym: "\\lambda_k", meaning: "varians sepanjang komponen ke-k" },
        { sym: "k \\ll d", meaning: "dimensi hasil jauh lebih kecil dari asli" },
      ],
      intuition: "Putar sumbu ke arah varians terbesar, lalu buang arah yang hampir datar — dimensi turun, info terjaga.",
    },
    en: {
      formulas: [
        { tex: "\\Sigma = \\frac{1}{n}\\sum_{i=1}^{n} (\\mathbf{x}_i - \\bar{\\mathbf{x}})(\\mathbf{x}_i - \\bar{\\mathbf{x}})^\\top", caption: "Covariance matrix of the centered data." },
        { tex: "\\Sigma \\mathbf{v}_k = \\lambda_k \\mathbf{v}_k", caption: "Eigenvector v_k = a principal component; \\lambda_k = its variance." },
        { tex: "\\mathbf{z} = W_k^\\top (\\mathbf{x} - \\bar{\\mathbf{x}}), \\quad W_k = [\\mathbf{v}_1 \\cdots \\mathbf{v}_k]", caption: "Project onto the top k components (d → k)." },
        { tex: "\\text{explained variance} = \\dfrac{\\lambda_1 + \\cdots + \\lambda_k}{\\sum_j \\lambda_j}", caption: "Proportion of information kept." },
      ],
      symbols: [
        { sym: "\\Sigma", meaning: "feature covariance matrix" },
        { sym: "\\mathbf{v}_k", meaning: "the k-th principal component (direction)" },
        { sym: "\\lambda_k", meaning: "variance along the k-th component" },
        { sym: "k \\ll d", meaning: "the reduced dimension is far smaller than the original" },
      ],
      intuition: "Rotate the axes toward the largest variance, then drop the nearly-flat directions — dimensions fall, info stays.",
    },
  },

  tsne: {
    id: {
      formulas: [
        { tex: "p_{j\\mid i} = \\dfrac{\\exp(-\\lVert \\mathbf{x}_i - \\mathbf{x}_j \\rVert^2 / 2\\sigma_i^2)}{\\sum_{k \\ne i} \\exp(-\\lVert \\mathbf{x}_i - \\mathbf{x}_k \\rVert^2 / 2\\sigma_i^2)}", caption: "Kemiripan di ruang berdimensi tinggi (Gaussian)." },
        { tex: "q_{ij} = \\dfrac{(1 + \\lVert \\mathbf{y}_i - \\mathbf{y}_j \\rVert^2)^{-1}}{\\sum_{k \\ne l}(1 + \\lVert \\mathbf{y}_k - \\mathbf{y}_l \\rVert^2)^{-1}}", caption: "Kemiripan di peta 2D (distribusi t berekor berat)." },
        { tex: "\\text{KL}(P \\parallel Q) = \\sum_{i \\ne j} p_{ij} \\log \\dfrac{p_{ij}}{q_{ij}}", caption: "Yang diminimalkan: beda dua peta kemiripan." },
      ],
      symbols: [
        { sym: "p_{j\\mid i}", meaning: "peluang j jadi tetangga i (ruang asli)" },
        { sym: "q_{ij}", meaning: "kemiripan di peta 2D hasil" },
        { sym: "\\sigma_i", meaning: "lebar Gaussian (diatur lewat perplexity)" },
        { sym: "\\mathbf{y}_i", meaning: "posisi titik ke-i di peta 2D" },
      ],
      intuition: "Samakan 'siapa bertetangga dengan siapa' antara ruang tinggi dan peta 2D; tetangga terjaga, bukan jaraknya.",
    },
    en: {
      formulas: [
        { tex: "p_{j\\mid i} = \\dfrac{\\exp(-\\lVert \\mathbf{x}_i - \\mathbf{x}_j \\rVert^2 / 2\\sigma_i^2)}{\\sum_{k \\ne i} \\exp(-\\lVert \\mathbf{x}_i - \\mathbf{x}_k \\rVert^2 / 2\\sigma_i^2)}", caption: "Similarity in high-D space (Gaussian)." },
        { tex: "q_{ij} = \\dfrac{(1 + \\lVert \\mathbf{y}_i - \\mathbf{y}_j \\rVert^2)^{-1}}{\\sum_{k \\ne l}(1 + \\lVert \\mathbf{y}_k - \\mathbf{y}_l \\rVert^2)^{-1}}", caption: "Similarity in the 2D map (heavy-tailed t-distribution)." },
        { tex: "\\text{KL}(P \\parallel Q) = \\sum_{i \\ne j} p_{ij} \\log \\dfrac{p_{ij}}{q_{ij}}", caption: "What is minimized: the gap between the two similarity maps." },
      ],
      symbols: [
        { sym: "p_{j\\mid i}", meaning: "probability j is i's neighbor (original space)" },
        { sym: "q_{ij}", meaning: "similarity in the resulting 2D map" },
        { sym: "\\sigma_i", meaning: "Gaussian width (set via perplexity)" },
        { sym: "\\mathbf{y}_i", meaning: "position of point i in the 2D map" },
      ],
      intuition: "Match 'who neighbors whom' between high-D and the 2D map; neighborhoods are preserved, not raw distances.",
    },
  },

  lda: {
    id: {
      formulas: [
        { tex: "S_W = \\sum_{c} \\sum_{i \\in c} (\\mathbf{x}_i - \\boldsymbol{\\mu}_c)(\\mathbf{x}_i - \\boldsymbol{\\mu}_c)^\\top", caption: "Sebaran DALAM kelas (within-class)." },
        { tex: "S_B = \\sum_{c} n_c (\\boldsymbol{\\mu}_c - \\boldsymbol{\\mu})(\\boldsymbol{\\mu}_c - \\boldsymbol{\\mu})^\\top", caption: "Sebaran ANTAR kelas (between-class)." },
        { tex: "\\mathbf{w}^{*} = \\arg\\max_{\\mathbf{w}} \\dfrac{\\mathbf{w}^\\top S_B \\mathbf{w}}{\\mathbf{w}^\\top S_W \\mathbf{w}}", caption: "Arah terbaik = maksimalkan rasio antar/dalam." },
      ],
      symbols: [
        { sym: "S_W", meaning: "sebaran di dalam tiap kelas" },
        { sym: "S_B", meaning: "sebaran antar rata-rata kelas" },
        { sym: "\\boldsymbol{\\mu}_c", meaning: "rata-rata kelas c" },
        { sym: "\\mathbf{w}^{*}", meaning: "arah proyeksi yang paling memisahkan kelas" },
      ],
      intuition: "Pilih arah yang membuat kelas saling menjauh tapi tiap kelas tetap rapat — pakai label (supervised).",
    },
    en: {
      formulas: [
        { tex: "S_W = \\sum_{c} \\sum_{i \\in c} (\\mathbf{x}_i - \\boldsymbol{\\mu}_c)(\\mathbf{x}_i - \\boldsymbol{\\mu}_c)^\\top", caption: "WITHIN-class scatter." },
        { tex: "S_B = \\sum_{c} n_c (\\boldsymbol{\\mu}_c - \\boldsymbol{\\mu})(\\boldsymbol{\\mu}_c - \\boldsymbol{\\mu})^\\top", caption: "BETWEEN-class scatter." },
        { tex: "\\mathbf{w}^{*} = \\arg\\max_{\\mathbf{w}} \\dfrac{\\mathbf{w}^\\top S_B \\mathbf{w}}{\\mathbf{w}^\\top S_W \\mathbf{w}}", caption: "Best direction = maximize the between/within ratio." },
      ],
      symbols: [
        { sym: "S_W", meaning: "scatter within each class" },
        { sym: "S_B", meaning: "scatter between class means" },
        { sym: "\\boldsymbol{\\mu}_c", meaning: "mean of class c" },
        { sym: "\\mathbf{w}^{*}", meaning: "projection direction that best separates classes" },
      ],
      intuition: "Pick the direction that pushes classes apart while keeping each class tight — using the labels (supervised).",
    },
  },

  dbscan: {
    id: {
      formulas: [
        { tex: "N_\\varepsilon(p) = \\{\\, q : \\lVert p - q \\rVert \\le \\varepsilon \\,\\}", caption: "Tetangga-ε: semua titik dalam radius ε dari p." },
        { tex: "p \\text{ core} \\iff |N_\\varepsilon(p)| \\ge \\text{minPts}", caption: "p jadi core jika tetangganya cukup banyak." },
        { tex: "\\text{noise} = \\{\\, p : p \\text{ bukan core dan bukan tepi} \\,\\}", caption: "Titik sepi ditandai sebagai noise." },
      ],
      symbols: [
        { sym: "\\varepsilon", meaning: "radius tetangga" },
        { sym: "\\text{minPts}", meaning: "jumlah tetangga minimum untuk jadi core" },
        { sym: "N_\\varepsilon(p)", meaning: "himpunan tetangga p dalam radius ε" },
      ],
      intuition: "Tumbuhkan cluster dari titik-titik padat yang saling terjangkau; yang terlalu sepi dibiarkan sebagai noise.",
    },
    en: {
      formulas: [
        { tex: "N_\\varepsilon(p) = \\{\\, q : \\lVert p - q \\rVert \\le \\varepsilon \\,\\}", caption: "ε-neighborhood: all points within radius ε of p." },
        { tex: "p \\text{ core} \\iff |N_\\varepsilon(p)| \\ge \\text{minPts}", caption: "p is a core point if it has enough neighbors." },
        { tex: "\\text{noise} = \\{\\, p : p \\text{ is neither core nor border} \\,\\}", caption: "Sparse points are flagged as noise." },
      ],
      symbols: [
        { sym: "\\varepsilon", meaning: "neighbor radius" },
        { sym: "\\text{minPts}", meaning: "minimum neighbors to be a core point" },
        { sym: "N_\\varepsilon(p)", meaning: "the set of p's neighbors within radius ε" },
      ],
      intuition: "Grow clusters from dense, mutually-reachable points; leave the too-sparse ones as noise.",
    },
  },
});

// ==================== CLASSIC AI (Search / Optimization / CSP) ====================
Object.assign(demoMath, {
  "search-pathfinding": {
    id: {
      formulas: [
        { tex: "f(n) = g(n) + h(n)", caption: "A*: estimasi total biaya = biaya tempuh + perkiraan sisa (heuristik)." },
        { tex: "h(n) = |x_n - x_{goal}| + |y_n - y_{goal}|", caption: "Heuristik jarak Manhattan (admissible untuk gerak 4-arah)." },
        { tex: "h(n) \\le h^*(n)", caption: "Admissible: heuristik tak pernah melebih-lebihkan → A* optimal." },
      ],
      symbols: [
        { sym: "g(n)", meaning: "biaya nyata dari start ke node n" },
        { sym: "h(n)", meaning: "perkiraan biaya dari n ke tujuan" },
        { sym: "f(n)", meaning: "prioritas node n di frontier (dibuka dari f terkecil)" },
        { sym: "h^*(n)", meaning: "biaya optimal sebenarnya dari n ke tujuan" },
      ],
      intuition: "BFS membuka berdasarkan kedalaman; A* membuka berdasarkan f(n)=g+h, sehingga menuju tujuan lebih terarah & menjelajah lebih sedikit node.",
    },
    en: {
      formulas: [
        { tex: "f(n) = g(n) + h(n)", caption: "A*: estimated total cost = cost-so-far + estimated remaining (heuristic)." },
        { tex: "h(n) = |x_n - x_{goal}| + |y_n - y_{goal}|", caption: "Manhattan-distance heuristic (admissible for 4-directional moves)." },
        { tex: "h(n) \\le h^*(n)", caption: "Admissible: the heuristic never overestimates → A* is optimal." },
      ],
      symbols: [
        { sym: "g(n)", meaning: "actual cost from start to node n" },
        { sym: "h(n)", meaning: "estimated cost from n to the goal" },
        { sym: "f(n)", meaning: "priority of node n in the frontier (expand smallest f)" },
        { sym: "h^*(n)", meaning: "the true optimal cost from n to the goal" },
      ],
      intuition: "BFS expands by depth; A* expands by f(n)=g+h, so it heads toward the goal more directly and explores fewer nodes.",
    },
  },

  "optimization-local-search": {
    id: {
      formulas: [
        { tex: "x_{t+1} = \\arg\\max_{x' \\in N(x_t)} f(x')", caption: "Hill Climbing: pindah ke tetangga terbaik; berhenti bila tak ada yang lebih baik." },
        { tex: "P(\\text{terima}) = \\exp\\!\\left(\\frac{\\Delta}{T}\\right),\\ \\Delta = f(x') - f(x_t) < 0", caption: "Simulated Annealing: peluang menerima langkah lebih buruk." },
        { tex: "T_{t+1} = \\alpha\\, T_t,\\quad 0 < \\alpha < 1", caption: "Cooling schedule: suhu menurun geometris tiap langkah." },
      ],
      symbols: [
        { sym: "N(x)", meaning: "himpunan tetangga dari keadaan x" },
        { sym: "\\Delta", meaning: "selisih nilai (negatif = langkah lebih buruk)" },
        { sym: "T", meaning: "suhu: tinggi = lebih berani menerima langkah buruk" },
        { sym: "\\alpha", meaning: "faktor pendinginan (mis. 0.95)" },
      ],
      intuition: "Hill Climbing hanya naik → terjebak di puncak lokal. SA kadang turun (peluang exp(Δ/T)) untuk lolos, lalu makin 'serakah' saat T mengecil.",
    },
    en: {
      formulas: [
        { tex: "x_{t+1} = \\arg\\max_{x' \\in N(x_t)} f(x')", caption: "Hill Climbing: move to the best neighbor; stop when none is better." },
        { tex: "P(\\text{accept}) = \\exp\\!\\left(\\frac{\\Delta}{T}\\right),\\ \\Delta = f(x') - f(x_t) < 0", caption: "Simulated Annealing: probability of accepting a worse move." },
        { tex: "T_{t+1} = \\alpha\\, T_t,\\quad 0 < \\alpha < 1", caption: "Cooling schedule: temperature decreases geometrically each step." },
      ],
      symbols: [
        { sym: "N(x)", meaning: "the set of neighbors of state x" },
        { sym: "\\Delta", meaning: "value difference (negative = a worse move)" },
        { sym: "T", meaning: "temperature: higher = more willing to accept worse moves" },
        { sym: "\\alpha", meaning: "cooling factor (e.g. 0.95)" },
      ],
      intuition: "Hill Climbing only goes up → gets trapped on a local peak. SA sometimes goes down (prob. exp(Δ/T)) to escape, then becomes greedier as T shrinks.",
    },
  },

  "genetic-algorithm": {
    id: {
      formulas: [
        { tex: "P(\\text{pilih } i) \\propto \\text{fitness}(i)", caption: "Seleksi: individu lebih bugar lebih mungkin jadi induk." },
        { tex: "x_{child} = \\tfrac{1}{2}(x_{p1} + x_{p2})", caption: "Crossover (blend): gabungkan dua induk." },
        { tex: "x' = x + \\mathcal{N}(0, \\sigma)", caption: "Mutasi: perubahan acak kecil (eksplorasi)." },
      ],
      symbols: [
        { sym: "\\text{fitness}", meaning: "nilai tujuan f(x) tiap individu" },
        { sym: "x_{p1}, x_{p2}", meaning: "dua induk terpilih" },
        { sym: "\\sigma", meaning: "besar mutasi (laju mutasi)" },
        { sym: "\\mathcal{N}(0,\\sigma)", meaning: "derau Gaussian berpusat 0" },
      ],
      intuition: "Alih-alih satu titik (hill climbing), GA menjaga POPULASI kandidat. Seleksi mendorong ke arah bagus, crossover menggabungkan ciri baik, mutasi menjaga keragaman → lebih tahan terhadap local optimum.",
    },
    en: {
      formulas: [
        { tex: "P(\\text{pick } i) \\propto \\text{fitness}(i)", caption: "Selection: fitter individuals are likelier to become parents." },
        { tex: "x_{child} = \\tfrac{1}{2}(x_{p1} + x_{p2})", caption: "Crossover (blend): combine two parents." },
        { tex: "x' = x + \\mathcal{N}(0, \\sigma)", caption: "Mutation: a small random change (exploration)." },
      ],
      symbols: [
        { sym: "\\text{fitness}", meaning: "the objective value f(x) of an individual" },
        { sym: "x_{p1}, x_{p2}", meaning: "two selected parents" },
        { sym: "\\sigma", meaning: "mutation magnitude (mutation rate)" },
        { sym: "\\mathcal{N}(0,\\sigma)", meaning: "zero-centered Gaussian noise" },
      ],
      intuition: "Instead of one point (hill climbing), GA keeps a POPULATION of candidates. Selection pushes toward good regions, crossover combines good traits, mutation preserves diversity → more robust to local optima.",
    },
  },

  "csp-map-coloring": {
    id: {
      formulas: [
        { tex: "\\langle X, D, C \\rangle", caption: "CSP: Variabel X, Domain D, dan Constraint C." },
        { tex: "\\forall (u,v) \\in E:\\ \\text{color}(u) \\ne \\text{color}(v)", caption: "Constraint pewarnaan: wilayah bertetangga harus beda warna." },
        { tex: "D_v \\leftarrow D_v \\setminus \\{\\text{color}(u)\\}", caption: "Forward checking: buang warna u dari domain tetangga v." },
      ],
      symbols: [
        { sym: "X", meaning: "variabel (tiap wilayah)" },
        { sym: "D_v", meaning: "domain (warna tersisa) untuk variabel v" },
        { sym: "C", meaning: "himpunan constraint (ketetanggaan)" },
        { sym: "E", meaning: "himpunan pasangan wilayah bertetangga" },
      ],
      intuition: "Backtracking mencoba warna & mundur saat buntu. Forward checking memangkas domain tetangga lebih awal sehingga buntu terdeteksi lebih cepat (lebih sedikit langkah).",
    },
    en: {
      formulas: [
        { tex: "\\langle X, D, C \\rangle", caption: "A CSP is defined by Variables X, Domains D, and Constraints C." },
        { tex: "\\forall (u,v) \\in E:\\ \\text{color}(u) \\ne \\text{color}(v)", caption: "Coloring constraint: adjacent regions must differ in color." },
        { tex: "D_v \\leftarrow D_v \\setminus \\{\\text{color}(u)\\}", caption: "Forward checking: remove u's color from neighbor v's domain." },
      ],
      symbols: [
        { sym: "X", meaning: "variables (each region)" },
        { sym: "D_v", meaning: "domain (remaining colors) for variable v" },
        { sym: "C", meaning: "the set of constraints (adjacencies)" },
        { sym: "E", meaning: "the set of adjacent region pairs" },
      ],
      intuition: "Backtracking tries colors & backtracks on dead ends. Forward checking prunes neighbor domains early, so dead ends are detected sooner (fewer steps).",
    },
  },
});

export const getDemoMath = (slug) => demoMath[slug] || null;
