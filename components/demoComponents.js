// Maps each demo slug to its React component. Kept separate from lib/demos.js
// (which is pure metadata) so the metadata can be imported by server components
// without pulling in client-only demo code.
import DimensionsDemo from "./demos/DimensionsDemo";
import KnnDemo from "./demos/KnnDemo";
import KMeansDemo from "./demos/KMeansDemo";
import RegressionDemo from "./demos/RegressionDemo";
import DecisionTreeDemo from "./demos/DecisionTreeDemo";
import NaiveBayesDemo from "./demos/NaiveBayesDemo";
import NeuralNetDemo from "./demos/NeuralNetDemo";
import CnnFiltersDemo from "./demos/CnnFiltersDemo";
import EdgeDetectionDemo from "./demos/EdgeDetectionDemo";
import PixelClassifierDemo from "./demos/PixelClassifierDemo";
import ActivationDemo from "./demos/ActivationDemo";
import WebcamVisionDemo from "./demos/WebcamVisionDemo";
import GridWorldDemo from "./demos/GridWorldDemo";
import BanditDemo from "./demos/BanditDemo";
import MazeValueDemo from "./demos/MazeValueDemo";
import CartPoleDemo from "./demos/CartPoleDemo";
import ExploreExploitDemo from "./demos/ExploreExploitDemo";
import DynamicPricingDemo from "./demos/DynamicPricingDemo";
import SentimentDemo from "./demos/SentimentDemo";
import TfidfDemo from "./demos/TfidfDemo";
import TokenizationDemo from "./demos/TokenizationDemo";
import EmbeddingsDemo from "./demos/EmbeddingsDemo";
import AttentionDemo from "./demos/AttentionDemo";
import NextTokenDemo from "./demos/NextTokenDemo";
import NerDemo from "./demos/NerDemo";
import AgenticAiDemo from "./demos/AgenticAiDemo";
import TransferNerDemo from "./demos/TransferNerDemo";
import TextCnnDemo from "./demos/TextCnnDemo";
import RnnTextDemo from "./demos/RnnTextDemo";
import ActiveLearningDemo from "./demos/ActiveLearningDemo";
import NluNlgDemo from "./demos/NluNlgDemo";
import LatentSpaceDemo from "./demos/LatentSpaceDemo";
import SpeechSpectrogramDemo from "./demos/SpeechSpectrogramDemo";
import GradientDescentDemo from "./demos/GradientDescentDemo";
import RocThresholdDemo from "./demos/RocThresholdDemo";
import RandomForestDemo from "./demos/RandomForestDemo";
import RagChatbotDemo from "./demos/RagChatbotDemo";
import CnnFilterImageDemo from "./demos/CnnFilterImageDemo";
import QLearningTrainDemo from "./demos/QLearningTrainDemo";
import PcaDemo from "./demos/PcaDemo";
import TsneDemo from "./demos/TsneDemo";
import LdaDemo from "./demos/LdaDemo";
import SvmDemo from "./demos/SvmDemo";
import DbscanDemo from "./demos/DbscanDemo";

import SearchPathDemo from "./demos/SearchPathDemo";
import OptimizationDemo from "./demos/OptimizationDemo";
import CspDemo from "./demos/CspDemo";
import GeneticDemo from "./demos/GeneticDemo";

export const demoComponents = {
  dimensions: DimensionsDemo,
  "search-pathfinding": SearchPathDemo,
  "optimization-local-search": OptimizationDemo,
  "genetic-algorithm": GeneticDemo,
  "csp-map-coloring": CspDemo,
  "supervised-knn": KnnDemo,
  "unsupervised-kmeans": KMeansDemo,
  regression: RegressionDemo,
  "decision-tree": DecisionTreeDemo,
  "naive-bayes": NaiveBayesDemo,
  "neural-network": NeuralNetDemo,
  "cnn-filters": CnnFiltersDemo,
  "edge-detection": EdgeDetectionDemo,
  "pixel-classifier": PixelClassifierDemo,
  "activation-functions": ActivationDemo,
  "webcam-vision": WebcamVisionDemo,
  "rl-gridworld": GridWorldDemo,
  "multi-armed-bandit": BanditDemo,
  "rl-maze": MazeValueDemo,
  cartpole: CartPoleDemo,
  "explore-exploit": ExploreExploitDemo,
  "dynamic-pricing": DynamicPricingDemo,
  "sentiment-naive-bayes": SentimentDemo,
  tfidf: TfidfDemo,
  tokenization: TokenizationDemo,
  "word-embeddings": EmbeddingsDemo,
  attention: AttentionDemo,
  "next-token": NextTokenDemo,
  ner: NerDemo,
  "agentic-ai": AgenticAiDemo,
  "transfer-ner": TransferNerDemo,
  "text-cnn": TextCnnDemo,
  "rnn-text": RnnTextDemo,
  "active-learning": ActiveLearningDemo,
  "nlu-nlg": NluNlgDemo,
  "latent-space": LatentSpaceDemo,
  "speech-spectrogram": SpeechSpectrogramDemo,
  "gradient-descent": GradientDescentDemo,
  "roc-threshold": RocThresholdDemo,
  "random-forest": RandomForestDemo,
  "rag-chatbot": RagChatbotDemo,
  "cnn-filter-image": CnnFilterImageDemo,
  "qlearning-train": QLearningTrainDemo,
  pca: PcaDemo,
  tsne: TsneDemo,
  lda: LdaDemo,
  svm: SvmDemo,
  dbscan: DbscanDemo,
};
