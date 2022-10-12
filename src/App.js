import React from 'react';
import Card from './components/Card';
import Form from './components/Form';

class App extends React.Component {
  state = {
    cardName: '',
    cardImage: '',
    cardDescription: '',
    cardAttr1: 0,
    cardAttr2: 0,
    cardAttr3: 0,
    cardRare: 'normal',
    hasTrunfo: false,
    cardTrunfo: false,
    isSaveButtonDisabled: true,
    baralho: [],
    filterName: '',
    filterRare: 'todas',
    filterTrunfo: false,
  };

  onInputChange = ({ target }) => {
    const { name } = target;
    const value = target.type === 'checkbox' ? target.checked : target.value;
    this.setState({ [name]: value }, () => {
      const {
        cardName,
        cardDescription,
        cardImage,
        cardAttr1,
        cardAttr2,
        cardAttr3,
      } = this.state;

      const attrSomaMax = 210;
      const attrMax = 90;
      const attrMin = 0;

      if (cardName !== '' && cardImage !== '' && cardDescription !== ''
      && Number(cardAttr1) + Number(cardAttr2) + Number(cardAttr3) <= attrSomaMax
      && cardAttr1 >= attrMin && cardAttr1 <= attrMax
      && cardAttr2 >= attrMin && cardAttr2 <= attrMax
      && cardAttr3 >= attrMin && cardAttr3 <= attrMax) {
        this.setState({ isSaveButtonDisabled: false });
      } else {
        this.setState({ isSaveButtonDisabled: true });
      }
    });
  };

  onSaveButtonClick = () => {
    const {
      cardName,
      cardDescription,
      cardImage,
      cardAttr1,
      cardAttr2,
      cardAttr3,
      cardRare,
      cardTrunfo,
    } = this.state;

    const card = {
      cardName,
      cardDescription,
      cardImage,
      cardAttr1,
      cardAttr2,
      cardAttr3,
      cardRare,
      cardTrunfo,
    };

    this.setState((prev) => ({ baralho: [...prev.baralho, card] }), () => {
      this.setState({
        cardName: '',
        cardImage: '',
        cardDescription: '',
        cardAttr1: 0,
        cardAttr2: 0,
        cardAttr3: 0,
        cardRare: 'normal',
        cardTrunfo: false,
        isSaveButtonDisabled: true,
      });
      const { baralho } = this.state;

      baralho.some((carta) => carta.cardTrunfo, this.setState({ hasTrunfo: true }));
    });
  };

  removeButton = (remove) => {
    const { baralho } = this.state;
    const filterRemove = baralho.filter((carta) => carta.cardName !== remove.cardName);
    this.setState({ baralho: filterRemove }, () => {
      this.setState({
        cardName: '',
        cardImage: '',
        cardDescription: '',
        cardAttr1: 0,
        cardAttr2: 0,
        cardAttr3: 0,
        cardRare: 'normal',
        cardTrunfo: false,
        isSaveButtonDisabled: true,
      });
      baralho.some((carta) => !(carta.cardTrunfo), this.setState({ hasTrunfo: false }));
    });
  };

  filterDeck = () => {
    const { baralho, filterName, filterRare, filterTrunfo } = this.state;

    if (filterTrunfo) {
      return baralho.filter((card) => card.cardTrunfo);
    }
    if (filterName) {
      return baralho
        .filter((card) => card.cardName.toLowerCase().includes(filterName
          .toLowerCase()));
    }
    if (filterRare === 'todas') {
      return baralho;
    }
    if (filterRare) {
      return baralho.filter((card) => card.cardRare === filterRare);
    }
  };

  render() {
    const {
      cardName,
      cardImage,
      cardDescription,
      cardAttr1,
      cardAttr2,
      cardAttr3,
      cardRare,
      hasTrunfo,
      cardTrunfo,
      isSaveButtonDisabled,
      filterName,
      filterRare,
      filterTrunfo,
    } = this.state;

    const allDeckFilter = this.filterDeck();

    return (
      <div>
        <h1>Tryunfo</h1>

        <Form
          cardName={ cardName }
          cardImage={ cardImage }
          cardDescription={ cardDescription }
          cardAttr1={ cardAttr1 }
          cardAttr2={ cardAttr2 }
          cardAttr3={ cardAttr3 }
          cardRare={ cardRare }
          hasTrunfo={ hasTrunfo }
          cardTrunfo={ cardTrunfo }
          onInputChange={ this.onInputChange }
          isSaveButtonDisabled={ isSaveButtonDisabled }
          onSaveButtonClick={ this.onSaveButtonClick }
        />

        <Card
          cardName={ cardName }
          cardImage={ cardImage }
          cardDescription={ cardDescription }
          cardAttr1={ cardAttr1 }
          cardAttr2={ cardAttr2 }
          cardAttr3={ cardAttr3 }
          cardRare={ cardRare }
          cardTrunfo={ cardTrunfo }
        />

        <section className="Deck">

          <label htmlFor="filterName">
            Filtrar por Nome:
            <input
              name="filterName"
              data-testid="name-filter"
              type="text"
              disabled={ filterTrunfo }
              value={ filterName }
              onChange={ this.onInputChange }
            />
          </label>

          <label htmlFor="filterRare">
            Filtrar por Raridade:
            <select
              name="filterRare"
              data-testid="rare-filter"
              disabled={ filterTrunfo }
              value={ filterRare }
              onChange={ this.onInputChange }
            >
              <option value="todas">todas</option>
              <option value="normal">normal</option>
              <option value="raro">raro</option>
              <option value="muito raro">muito raro</option>
            </select>
          </label>

          <label htmlFor="filterTrunfo">
            Super Trunfo:
            <input
              name="filterTrunfo"
              data-testid="trunfo-filter"
              type="checkbox"
              checked={ filterTrunfo }
              onChange={ this.onInputChange }
            />
          </label>

          { allDeckFilter.map((item) => (
            <div key={ item.cardName }>
              <Card
                cardName={ item.cardName }
                cardImage={ item.cardImage }
                cardDescription={ item.cardDescription }
                cardAttr1={ item.cardAttr1 }
                cardAttr2={ item.cardAttr2 }
                cardAttr3={ item.cardAttr3 }
                cardRare={ item.cardRare }
                cardTrunfo={ item.cardTrunfo }
              />
              <button
                data-testid="delete-button"
                type="button"
                onClick={ () => this.removeButton(item) }
              >
                Excluir
              </button>
            </div>
          )) }
        </section>
      </div>
    );
  }
}

export default App;
