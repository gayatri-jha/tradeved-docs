import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    // Top-level doc
    'intro',

    // tutorial-basics folder
    {
      type: 'category',
      label: 'Tutorial Basics',
      collapsible: true,
      collapsed: false,
      items: [
        'tutorial-basics/create-a-document',
        'tutorial-basics/create-a-blog-post',
        'tutorial-basics/create-a-page',
        'tutorial-basics/markdown-features',
        'tutorial-basics/deploy-your-site',
        'tutorial-basics/congratulations'
      ],
    },
    //Learning Layer
    {
      type: 'category',
      label: 'Learning Layer',
      collapsible: true,
      collapsed: false,
      items: [
        'Learning Layer/Quiz',
        'Learning Layer/Quiz(advance)',
        'Learning Layer/Quest',
        'Learning Layer/quest_Adaptive',
        'Learning Layer/Trade_journal',
        'Learning Layer/Paper_Trading'


      ],},
      // systematic layer
       {
      type: 'category',
      label: 'systematic Layer',
      collapsible: true,
      collapsed: false,
      items: [
        'systematic layer/From Manual to Systematic',
        'systematic layer/Strategy Rules Engine',
        'systematic layer/Alert Engine',
        'systematic layer/No-Code Algo Trading'
      ],},
        // Trader transformation cycles
        {
      type: 'category',
      label: ' Trader Transformation Cycles',
      collapsible: true,
      collapsed: false,
      items: [
        'Trader Transformation Cycles/Trader Transformation Model',
        'Trader Transformation Cycles/Beginner Cycle',
        'Trader Transformation Cycles/Developing Trader Cycle',
        'Trader Transformation Cycles/Systematic Trader Cycle',
        'Trader Transformation Cycles/Algo Trader Cycle'
      ],},

      //Internal cross linking structure
        {
      type: 'category',
      label: 'Internal cross linking structure',
      collapsible: true,
      collapsed: false,
      items: [
        'Internal cross linking structure/Internal cross linking structure'
        
      ],},

      // Risk & Compliance

         {
      type: 'category',
      label: 'Risk & Compliance',
      collapsible: true,
      collapsed: false,
      items: [
        'Risk & Compliance/Risk & Compliance'
        
      ],},

      //FAQs

               {
      type: 'category',
      label: 'FAQs',
      collapsible: true,
      collapsed: false,
      items: [
        'FAQs/FAQs'
        
      ],},
      // Market Scanner 
      {
      type: 'category',
      label: 'Strategy Layer',
      collapsible: true,
      collapsed: false,
      items: [
        'Strategy Layer/Market-Scanner',
        'Strategy Layer/Strategy Backtesting',
        'Strategy Layer/Strategy Visulaize'


        
      ],},


    //sample
    {
      type: 'category',
      label: 'sample',
      collapsible: true,
      collapsed: false,
      items: [
        'sample/create-a-blog-post',
      ],
    },

    // tutorial-extras folder
    {
      type: 'category',
      label: 'Tutorial Extras',
      collapsible: true,
      collapsed: true,
      items: [
        'tutorial-extras/manage-docs-versions',
        'tutorial-extras/translate-your-site',
      ],
    },
  ],
};

export default sidebars;