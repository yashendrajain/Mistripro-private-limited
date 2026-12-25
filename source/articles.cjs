const stories = [
  [
    'booking',
    'MistriPro',
    'What does the ₹99 connection fee cover?',
    'How to separate the MistriPro fee from the price of the work.',
    'tool',
    [
      [
        'One connection fee',
        'A dripping tap and a renovation both start with finding the right person. MistriPro charges ₹99 for the connection in either case. We take no additional fee or share of the job.',
      ],
      [
        'Ask for a breakdown',
        'Once the plumber arrives, confirm the visit with the arrival code. Ask what caused the leak, which parts need replacing and what the labour will cost. Agree on who buys the parts before work starts.',
      ],
      [
        'Close the booking',
        'If you decline the quote, use the on-site cancellation code. If you go ahead, check the repair, settle the agreed amount directly with the worker and share the completion code. You can then download the booking invoice.',
      ],
    ],
  ],
  [
    'job-brief',
    'Home projects',
    'A better way to describe a repair',
    'Three details that help a tradesperson understand the job before they arrive.',
    'paint',
    [
      [
        'Describe what you see',
        '“The paint is peeling below the bedroom window” tells a painter more than “paint problem”. Include when you first noticed it and whether it gets worse after rain. Leave the diagnosis to the person inspecting the wall.',
      ],
      [
        'Show the scale',
        'Take one wide photo of the wall and one close-up of the damaged area. Add rough measurements if you have them. Keep personal documents and people out of the frame.',
      ],
      [
        'Mention access',
        'A fourth-floor flat with no lift changes how materials get upstairs. Mention access restrictions, allowed work hours and whether furniture needs to be moved. Those details can change the quote.',
      ],
    ],
  ],
  [
    'crew',
    'Construction',
    'One worker or a whole crew?',
    'How to plan the different skills and shifts a small building project needs.',
    'hat',
    [
      [
        'Break the project into tasks',
        'For a courtyard wall, someone needs to move materials, lay bricks, finish the surface and paint it. Write each task separately before deciding how many people to call.',
      ],
      [
        'Plan the sequence',
        'Ask the lead mason which tasks can overlap and how long surfaces need to cure. A painter booked too early can lose a working day. Confirm when materials will arrive before fixing dates.',
      ],
      [
        'Choose the booking',
        'A single inspection makes sense when you still need a quote. If the scope is clear, MistriPro’s crew planner lets you select trades, headcounts and shifts. Confirm the work and rates with the crew before the first shift.',
      ],
    ],
  ],
]
module.exports = stories.concat(require('./content.cjs').extra)
