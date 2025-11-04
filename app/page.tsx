export default function Home() {
  const papers = [
    {
      number: 1,
      title: "A Few Useful Things to Know About Machine Learning",
      authors: "Pedro Domingos",
      year: "2012",
      description: "This paper provides a comprehensive overview of essential machine learning concepts, common pitfalls, and practical lessons. It's written in an accessible style and covers 12 key insights that every ML practitioner should know.",
      why: "Perfect starting point for beginners as it explains the broader landscape of machine learning without heavy mathematics. It provides intuitive understanding of concepts like overfitting, bias-variance tradeoff, and feature engineering.",
      link: "https://homes.cs.washington.edu/~pedrod/papers/cacm12.pdf"
    },
    {
      number: 2,
      title: "Attention Is All You Need",
      authors: "Ashish Vaswani et al.",
      year: "2017",
      description: "This groundbreaking paper introduced the Transformer architecture, which relies entirely on self-attention mechanisms and discards traditional recurrent structures. It revolutionized natural language processing and laid the foundation for modern LLMs.",
      why: "Essential for understanding modern AI including ChatGPT, BERT, and GPT models. While technical, it's well-written and includes clear diagrams. Understanding transformers is crucial for anyone working with state-of-the-art NLP.",
      link: "https://arxiv.org/abs/1706.03762"
    },
    {
      number: 3,
      title: "ImageNet Classification with Deep Convolutional Neural Networks",
      authors: "Alex Krizhevsky, Ilya Sutskever, Geoffrey E. Hinton",
      year: "2012",
      description: "Often called the 'AlexNet' paper, this work introduced a deep convolutional neural network that significantly improved image classification benchmarks and marked a turning point in computer vision and the deep learning revolution.",
      why: "This paper demonstrates the power of deep learning in a concrete, visual way. It's easier to grasp than many theoretical papers because you can see the results. It also introduces key concepts like dropout and ReLU activation that are still used today.",
      link: "https://papers.nips.cc/paper/4824-imagenet-classification-with-deep-convolutional-neural-networks.pdf"
    },
    {
      number: 4,
      title: "Distributed Representations of Words and Phrases and their Compositionality",
      authors: "Tomas Mikolov, Ilya Sutskever, Kai Chen, Greg Corrado, Jeffrey Dean",
      year: "2013",
      description: "This paper introduced Word2Vec, a method for learning word embeddings that capture semantic relationships. It showed how words can be represented as vectors in a way that similar words have similar vectors.",
      why: "Word embeddings are fundamental to modern NLP. This paper is relatively accessible and demonstrates an elegant solution to representing language mathematically. The famous 'king - man + woman = queen' example makes the concept intuitive.",
      link: "https://arxiv.org/abs/1310.4546"
    },
    {
      number: 5,
      title: "Introduction to Machine Learning, Neural Networks, and Deep Learning",
      authors: "Richard K. Choi et al.",
      year: "2020",
      description: "Published in Translational Vision Science & Technology, this paper provides a non-technical explanation of machine learning methods specifically designed for readers without a technical background. It explains AI, ML, DL, and ANNs in accessible terms.",
      why: "Unlike most research papers, this is specifically written for beginners. It provides clear definitions and explanations without assuming prior knowledge. Great for understanding how AI, ML, and deep learning relate to each other.",
      link: "https://tvst.arvojournals.org/article.aspx?articleid=2762344"
    }
  ];

  return (
    <div className="container">
      <header className="header">
        <h1>Top 5 ML Papers for Beginners</h1>
        <p>Essential machine learning papers to kickstart your journey</p>
      </header>

      <div className="papers-grid">
        {papers.map((paper) => (
          <div key={paper.number} className="paper-card">
            <span className="paper-number">Paper #{paper.number}</span>
            <h2 className="paper-title">{paper.title}</h2>
            <p className="paper-authors">{paper.authors}</p>
            <p className="paper-year">{paper.year}</p>
            <p className="paper-description">{paper.description}</p>
            <div className="paper-why">
              <h3>Why Read This?</h3>
              <p>{paper.why}</p>
            </div>
            <a
              href={paper.link}
              target="_blank"
              rel="noopener noreferrer"
              className="paper-link"
            >
              Read Paper
            </a>
          </div>
        ))}
      </div>

      <footer className="footer">
        <p>Research compiled from academic sources and ML community recommendations • 2025</p>
      </footer>
    </div>
  );
}
