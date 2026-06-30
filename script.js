const stats = [
  { title: 'Most World Cup titles', value: '5', detail: 'Brazil has won the tournament the most times.' },
  { title: 'Top scorer', value: '16', detail: 'Miroslav Klose scored the most goals in World Cup history.' },
  { title: 'Most appearances', value: '25', detail: 'Lothar Matthäus made the most World Cup appearances.' },
  { title: 'Youngest goalscorer', value: '17', detail: 'Pelé was the youngest player to score in a World Cup final.' }
];

const legends = [
  {
    name: 'Zidane',
    role: 'French midfield genius',
    fact: 'A two-time World Cup finalist and one of football’s most elegant playmakers.',
    stats: ['Appearances: 125', 'Goals: 31', 'Assists: 54', 'World Cups: 1']
  },
  {
    name: 'CR7',
    role: 'Portuguese superstar',
    fact: 'One of the greatest modern attackers with legendary international impact.',
    stats: ['Appearances: 206', 'Goals: 130', 'Assists: 45', 'World Cups: 0']
  },
  {
    name: 'Messi',
    role: 'Argentina icon',
    fact: 'The ultimate World Cup-winning playmaker and record-setter.',
    stats: ['Appearances: 191', 'Goals: 112', 'Assists: 58', 'World Cups: 2']
  },
  {
    name: 'Mbappé',
    role: 'French goal machine',
    fact: 'A modern star with elite pace, finishing, and World Cup pedigree.',
    stats: ['Appearances: 92', 'Goals: 48', 'Assists: 24', 'World Cups: 1']
  }
];

const finals = [
  { year: 1998, final: 'France vs Brazil', score: '3-0', goldenBall: 'Ronaldo', goldenBoot: 'Davor Šuker' },
  { year: 2002, final: 'Brazil vs Germany', score: '2-0', goldenBall: 'Oliver Kahn', goldenBoot: 'Ronaldo' },
  { year: 2006, final: 'Italy vs France', score: '1-1 (5-3 pens)', goldenBall: 'Zinedine Zidane', goldenBoot: 'Miroslav Klose' },
  { year: 2010, final: 'Spain vs Netherlands', score: '1-0', goldenBall: 'Diego Forlán', goldenBoot: 'Thomas Müller' },
  { year: 2014, final: 'Germany vs Argentina', score: '1-0', goldenBall: 'Lionel Messi', goldenBoot: 'James Rodríguez' },
  { year: 2018, final: 'France vs Croatia', score: '4-2', goldenBall: 'Luka Modrić', goldenBoot: 'Harry Kane' },
  { year: 2022, final: 'Argentina vs France', score: '3-3 (4-2 pens)', goldenBall: 'Lionel Messi', goldenBoot: 'Kylian Mbappé' }
];

function renderCards() {
  const statsGrid = document.getElementById('statsGrid');
  const legendGrid = document.getElementById('legendGrid');
  const finalsTableBody = document.getElementById('finalsTableBody');

  statsGrid.innerHTML = stats
    .map(
      (item) => `
        <article class="card">
          <h3>${item.title}</h3>
          <div class="value">${item.value}</div>
          <p class="detail">${item.detail}</p>
        </article>
      `
    )
    .join('');

  legendGrid.innerHTML = legends
    .map(
      (item) => `
        <article class="card">
          <h3>${item.name}</h3>
          <p class="detail">${item.role}</p>
          <p>${item.fact}</p>
          <div class="player-stats">
            ${item.stats.map((stat) => `<span>${stat}</span>`).join('')}
          </div>
        </article>
      `
    )
    .join('');

  finalsTableBody.innerHTML = finals
    .map(
      (item) => `
        <tr>
          <td>${item.year}</td>
          <td>${item.final}</td>
          <td>${item.score}</td>
          <td>${item.goldenBall}</td>
          <td>${item.goldenBoot}</td>
        </tr>
      `
    )
    .join('');
}

renderCards();
