const PromptSuggestion = ({ icon, purpose, question }) => (
  <div className="flex-shrink-0 flex gap-2 p-4 pr-8 bg-gray-900/40 backdrop-blur-md border border-cyan-neon/20 rounded-lg hover:border-cyan-neon/50 transition-colors">
    {icon}
    <div className="text-sm text-gray-200">
      {purpose}
      <div className="text-gray-450">{question}</div>
    </div>
  </div>
);

export default function PromptSuggestions() {
  return (
    <>
      <PromptSuggestion
        icon="⛅"
        purpose="I'm updating my wardrobe for fall."
        question="What are some staple items I should add?"
      />
      <PromptSuggestion
        icon="🍴"
        purpose="I have eggs, tomatoes and onions."
        question="What are 5 dishes I can make?"
      />
      <PromptSuggestion
        icon="🖥️"
        purpose="I'm prepping for a job interview."
        question="Can you role play with me to help me prepare?"
      />
    </>
  );
}
