export const questions = [
  {
    id: 1,
    question: "What do you want to learn about today?",
    options: [
      { id: 'a', text: "Neural Networks" },
      { id: 'b', text: "Deep Learning" },
      { id: 'c', text: "Machine Learning Basics" },
      { id: 'd', text: "Python Programming" }
    ],
    responses: {
      a: "Great choice! Neural Networks are the foundation of modern AI. Let me explain how artificial neurons work and how they're connected in layers. Would you like to start with the basics of perceptrons?",
      b: "Excellent! Deep Learning is a powerful subset of machine learning. It uses multiple layers of neural networks to learn complex patterns. Are you interested in understanding convolutional neural networks or recurrent neural networks?",
      c: "Perfect starting point! Machine Learning is about teaching computers to learn from data. Let's begin with supervised learning and the concept of training models. Would you like to know more about classification or regression?",
      d: "Good idea! Python is the go-to language for AI and machine learning. We can explore libraries like TensorFlow, PyTorch, and scikit-learn. Should we start with basic syntax or jump into NumPy arrays?"
    }
  },
  {
    id: 2,
    question: "How familiar are you with mathematics and statistics?",
    options: [
      { id: 'a', text: "Very familiar, use it regularly" },
      { id: 'b', text: "Somewhat familiar, can refresh" },
      { id: 'c', text: "Not very familiar, need basics" },
      { id: 'd', text: "Expert level" }
    ],
    responses: {
      a: "Awesome! With your strong math background, we can dive into the mathematical foundations of neural networks, including linear algebra and calculus. Ready for some matrix operations and backpropagation?",
      b: "Good! We'll refresh your knowledge as we go. I'll explain concepts like probability distributions, matrix operations, and optimization. Don't worry, we'll take it step by step.",
      c: "No problem at all! Many successful AI engineers started here. We'll build up your math skills gradually with visual explanations and practical examples. Let's start with the basics of linear algebra.",
      d: "Fantastic! With expert-level math knowledge, you can master the most advanced AI concepts. Let's explore topics like Bayesian inference, advanced optimization techniques, and information theory."
    }
  },
  {
    id: 3,
    question: "What's your primary learning goal?",
    options: [
      { id: 'a', text: "Career advancement" },
      { id: 'b', text: "Personal interest" },
      { id: 'c', text: "Build projects" },
      { id: 'd', text: "Research and academia" }
    ],
    responses: {
      a: "Career-focused learning! That's practical. Let's focus on in-demand skills, industry best practices, and real-world projects that you can showcase to employers. We'll also cover interview preparation for AI roles.",
      b: "Wonderful! Personal learning is the most rewarding. We can explore cutting-edge research, experiment with creative applications, and dive deep into topics that fascinate you. What area interests you most?",
      c: "Perfect! Building projects is the best way to learn. We'll create practical applications, work with real datasets, and build a portfolio. Would you like to start with a recommendation system, image classifier, or chatbot?",
      d: "Academic excellence! Let's explore research papers, advanced theories, and contribute to the scientific understanding of AI. We can discuss recent breakthroughs and experimental methodologies."
    }
  },
  {
    id: 4,
    question: "How much time can you dedicate daily?",
    options: [
      { id: 'a', text: "Less than 1 hour" },
      { id: 'b', text: "1-2 hours" },
      { id: 'c', text: "2-4 hours" },
      { id: 'd', text: "4+ hours" }
    ],
    responses: {
      a: "Perfect! Short, focused sessions work great. We'll break down concepts into bite-sized lessons. Even 30 minutes of focused learning daily builds momentum. Consistency beats intensity!",
      b: "Ideal! 1-2 hours daily is the sweet spot for learning and retention. You'll have time for lectures, practice, and project work. This pace allows for deep understanding without burnout.",
      c: "Excellent commitment! With 2-4 hours daily, you can combine theory with hands-on coding. You'll progress quickly and tackle more complex projects. This is a great learning velocity.",
      d: "Wow, that's amazing dedication! With 4+ hours daily, you're on a fast track to mastery. You can explore advanced topics, contribute to open source, and build impressive portfolio projects rapidly."
    }
  },
  {
    id: 5,
    question: "Which learning style works best for you?",
    options: [
      { id: 'a', text: "Visual and diagrams" },
      { id: 'b', text: "Hands-on coding" },
      { id: 'c', text: "Theory and explanation" },
      { id: 'd', text: "Mixed approach" }
    ],
    responses: {
      a: "Great! Visual learners thrive with diagrams and visualizations. I'll use lots of flowcharts, network architecture diagrams, and visual explanations. We'll explore tools like TensorFlow visualization and matplotlib for data visualization.",
      b: "Excellent! Learning by doing is powerful. We'll write code immediately, experiment with algorithms, and build real projects. Get ready for Jupyter notebooks, Google Colab, and hands-on experiments!",
      c: "Perfect for deep learning! Understanding the 'why' behind algorithms is crucial. We'll explore mathematical foundations, read research papers, and build intuition through thorough explanations.",
      d: "Smart choice! Combining multiple approaches gives you the best understanding. We'll mix videos, coding, theory, and projects to create a comprehensive learning experience that sticks."
    }
  }
]

export function getNextQuestion(currentQuestionId) {
  const currentIndex = questions.findIndex(q => q.id === currentQuestionId)
  if (currentIndex < questions.length - 1) {
    return questions[currentIndex + 1]
  }
  return null
}

export function getResponse(questionId, optionId) {
  const question = questions.find(q => q.id === questionId)
  if (question && question.responses[optionId]) {
    return question.responses[optionId]
  }
  return "That's a great choice! Let's explore this together."
}

export function getOption(questionId, optionId) {
  const question = questions.find(q => q.id === questionId)
  if (question) {
    const option = question.options.find(o => o.id === optionId)
    return option ? option.text : null
  }
  return null
}
