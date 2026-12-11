// A small fixed state for component and reducer tests.
export const users = {
  sarahedo: {
    id: 'sarahedo',
    password: 'password123',
    name: 'Sarah Edo',
    avatarURL: '/avatars/sarahedo.svg',
    answers: { q1: 'optionOne', q2: 'optionTwo' },
    questions: ['q1'],
  },
  tylermcginnis: {
    id: 'tylermcginnis',
    password: 'abc321',
    name: 'Tyler McGinnis',
    avatarURL: '/avatars/tylermcginnis.svg',
    answers: { q1: 'optionOne' },
    questions: ['q2', 'q3'],
  },
  zoshikanlu: {
    id: 'zoshikanlu',
    password: 'pass246',
    name: 'Zenobia Oshikanlu',
    avatarURL: '/avatars/zoshikanlu.svg',
    answers: {},
    questions: [],
  },
};

export const questions = {
  q1: {
    id: 'q1',
    author: 'sarahedo',
    timestamp: 1000,
    optionOne: { text: 'use tabs', votes: ['sarahedo', 'tylermcginnis'] },
    optionTwo: { text: 'use spaces', votes: [] },
  },
  q2: {
    id: 'q2',
    author: 'tylermcginnis',
    timestamp: 3000,
    optionOne: { text: 'meet on Mondays', votes: [] },
    optionTwo: { text: 'meet on Fridays', votes: ['sarahedo'] },
  },
  q3: {
    id: 'q3',
    author: 'tylermcginnis',
    timestamp: 2000,
    optionOne: { text: 'ship weekly', votes: [] },
    optionTwo: { text: 'ship monthly', votes: [] },
  },
};

export function makeState(overrides = {}) {
  return { authedUser: 'sarahedo', users, questions, loading: false, ...overrides };
}
