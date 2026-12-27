// All wording for the site lives here. Phone, email, address and hours are samples.
export const practice = {
  name: 'Nettlewick',
  phone: '(555) 555-0142',
  tel: '+15555550142',
  email: 'desk@nettlewick.example',
  address: '8 Mill Lane, Nettlewick',
  hours: 'Monday to Saturday, 7:30 to 18:30',
};

export const day = [
  {
    time: '07:40',
    title: 'Vet day can be an ordinary day.',
    text: 'Nettlewick is a small practice for dogs, cats, rabbits, birds and tortoises. Scroll to walk through a day with us.',
    book: true,
  },
  {
    time: '10:15',
    title: 'Mornings are for check-ups.',
    text: 'We examine animals wherever they settle: on the table, on the floor or in your lap.',
  },
  {
    time: '13:00',
    title: 'Surgery happens after lunch.',
    text: 'One patient at a time. We phone you when your animal is awake, not at the end of the list.',
  },
  {
    time: '17:30',
    title: 'Home time, with a plan.',
    text: 'You leave with written notes: what we found, what to give, and what would make us want to see you again.',
  },
  {
    time: '22:00',
    title: 'The night phone is on.',
    text: 'A vet answers it. If it can wait until morning, we will tell you so.',
    call: true,
  },
];

export const animals = [
  {
    id: 'dog', label: 'Dog', length: '30 minutes', often: 'Once a year, twice from age eight',
    bring: 'A favourite treat and a normal lead',
    text: 'Wait outside if the waiting room is too much. We will come and get you.',
  },
  {
    id: 'cat', label: 'Cat', length: '30 minutes', often: 'Once a year, twice from age ten',
    bring: 'A carrier that opens from the top, with a blanket from home',
    text: 'Cats go straight to a quiet room. The carrier stays off the floor and covered.',
  },
  {
    id: 'rabbit', label: 'Rabbit', length: '30 minutes', often: 'Twice a year, mostly for teeth',
    bring: 'Hay, and a bonded companion if there is one',
    text: 'Bring both rabbits even if only one is ill. They cope better together.',
  },
  {
    id: 'bird', label: 'Bird', length: '40 minutes', often: 'Once a year',
    bring: 'The usual cage, uncleaned, so we can see droppings',
    text: 'We dim the lights before we open the cage, and keep handling short.',
  },
  {
    id: 'tortoise', label: 'Tortoise', length: '40 minutes', often: 'Before and after hibernation',
    bring: 'A ventilated box and a note of recent weights',
    text: 'We weigh and measure at every visit, because slow changes are the ones that matter.',
  },
];

export const care = [
  { name: 'Check-ups', time: '30 min', text: 'Nose to tail, with weight, teeth, heart and joints recorded each time so we can compare.' },
  { name: 'Vaccination', time: '15 min', text: 'Only what your animal needs for its age, its habits and where you live.' },
  { name: 'Teeth', time: 'Half a day', text: 'Scaling, X-rays and extractions under anaesthetic, with photos of what we found.' },
  { name: 'Surgery', time: 'Day stay', text: 'Neutering, lumps and soft tissue operations. A nurse stays beside your animal until it is standing.' },
  { name: 'Scans and blood tests', time: 'Same day', text: 'X-ray, ultrasound and an in-house lab, so most answers come before you leave.' },
  { name: 'Skin and ears', time: '30 min', text: 'Itching has a cause. We look for it before reaching for another cream.' },
  { name: 'Older animals', time: '45 min', text: 'Longer appointments for stiffness, appetite, sight and the harder conversations.' },
  { name: 'Goodbyes', time: 'As long as it takes', text: 'At the practice or at your home. Nobody will hurry you.' },
];

export const steps = [
  { title: 'Tell us who is coming', text: 'Send the form or phone us. Mention anything that frightens your animal, so we can plan around it.' },
  { title: 'Let us fetch the history', text: 'Give us the name of your last vet and we will ask for the records.' },
  { title: 'Arrive when it suits you', text: 'Wait inside, in the garden or in your car. Text us from wherever you are.' },
  { title: 'Leave with it in writing', text: 'You get the findings, the plan and the cost of any next step before you agree to it.' },
];

export const questions = [
  { q: 'Do I need to register first?', a: 'No. We register you when you book the first appointment.' },
  { q: 'My dog bites when scared. Can you still see us?', a: 'Yes. Say so when you book. We will set aside more time and may suggest a mild sedative to give at home first.' },
  { q: 'Should my animal skip breakfast?', a: 'Only before an anaesthetic, and only if we tell you to. Rabbits and birds should never be starved.' },
  { q: 'Will I know the cost beforehand?', a: 'Yes. You get a written estimate before any treatment, and we phone you if it changes.' },
  { q: 'What counts as an emergency?', a: 'Trouble breathing, collapse, heavy bleeding, a swollen hard belly, straining without passing urine, or a rabbit that has stopped eating. Phone at once, at any hour.' },
];

export const notes = [
  {
    slug: 'leave-the-carrier-out', animal: 'cat', title: 'Leave the carrier out all week',
    intro: 'A carrier that only appears on vet day teaches a cat to hide from it.',
    body: [
      ['Make it furniture', 'Put the carrier in a room your cat already likes, door off or tied open, with a blanket that smells of home. Then ignore it.'],
      ['Feed near it, then in it', 'Move a meal or a few treats closer each day. Most cats step inside by themselves once nobody is watching.'],
      ['Practise short trips', 'Close the door for a minute, then open it. Later, carry it round the house. Stop while your cat is still calm.'],
      ['On the day', 'Cover the carrier with a towel and hold it from underneath so it does not swing.'],
    ],
  },
  {
    slug: 'when-a-rabbit-stops-eating', animal: 'rabbit', title: 'When a rabbit stops eating, phone us',
    intro: 'A rabbit’s gut has to keep moving. A missed meal can be the first sign that it has slowed down.',
    body: [
      ['What to look for', 'Untouched hay, fewer or smaller droppings, sitting hunched, or grinding the teeth. Rabbits hide pain well, so small changes count.'],
      ['How long to wait', 'Do not wait overnight. If your rabbit has not eaten or passed droppings for several hours, call a vet.'],
      ['What usually causes it', 'Dental pain, too little hay, stress and other illness are common. Treating the cause matters as much as getting the gut going.'],
      ['Preventing it', 'Hay should be most of what a rabbit eats, with fresh water always there and teeth checked regularly.'],
    ],
  },
  {
    slug: 'weigh-your-tortoise', animal: 'tortoise', title: 'Weigh your tortoise every month',
    intro: 'Kitchen scales will tell you more than looking will.',
    body: [
      ['Keep a simple log', 'Write down the date, the weight and the shell length. A steady line is good news.'],
      ['Before hibernation', 'Not every tortoise should hibernate. Have a vet check weight and health first, especially for young, thin or unwell animals.'],
      ['During hibernation', 'Weigh briefly and gently at regular intervals. Marked weight loss, or passing urine, is a reason to end it and call us.'],
      ['Afterwards', 'Offer a warm shallow bath and food. If your tortoise is not eating within about a week, book a visit.'],
    ],
  },
];
