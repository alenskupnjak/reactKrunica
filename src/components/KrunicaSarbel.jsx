import { observer } from 'mobx-react';
import { Container } from '@mui/material';
import { makeStyles } from '@mui/styles';

import { storeKrunica } from '../store/KrunicaStore';
import OceNas from './OceNas';
import SlikaKrunicaSarbel from './slike/SlikaKrunicaSarbel';
import ZdravoMarijaPocetak from './ZdravoMarijaPocetak';
import ZdravoMarijaKraj from './ZdravoMarijaKraj';
import Amen from './Amen';
import { getColor } from '../store/boje';

const useStyles = makeStyles((theme) => ({
  gospa: {
    color: getColor(2),
    animation: `$pomakDesno 1000ms ${theme.transitions.easing.easeInOut}`,
    '&:hover': {
      color: 'green',
    },
  },
  opisZrnaKrunica: {
    color: 'black',
    fontStyle: 'italic',
    fontSize: '1rem',
    marginTop: '1rem',
    justifyContent: 'center',
    marginBottom: '1rem',
    textAlign: 'center',
  },
  plavoZrno: {
    color: 'blue',
    fontStyle: 'italic',
    fontSize: '1rem',
    marginTop: '1rem',
    justifyContent: 'center',
    marginBottom: '1rem',
    textAlign: 'center',
  },
  crvenoZrno: {
    color: 'red',
    fontStyle: 'italic',
    fontSize: '1rem',
    marginTop: '1rem',
    justifyContent: 'center',
    marginBottom: '1rem',
    textAlign: 'center',
  },
  bijeloZrno: {
    color: 'lightgrey',
    fontStyle: 'italic',
    fontSize: '1rem',
    marginTop: '1rem',
    justifyContent: 'center',
    marginBottom: '1rem',
    textAlign: 'center',
  },
  slikaKrunice: {
    position: 'relative',
    left: '0',
    top: '0',
    height: '80vh',
    width: '100%',
  },
  opisIsus: {
    fontSize: '1.6rem',
    // fontStyle: 'italic',
    marginTop: '1rem',
  },
  nivo: {
    zIndex: '5',
  },
  '@keyframes pomakDesno': {
    '0%': {
      opacity: 0,
      transform: 'translateX(-50%)',
    },
    '100%': {
      opacity: 1,
      transform: 'translateX(0)',
    },
  },
  [theme.breakpoints.up('sm')]: {
    backgroundColor: 'blue',
    color: '#555',
    border: '1px solid #ece7e7',
    slikaKrunice: {
      position: 'relative',
      left: '31%',
      top: '0',
      height: '100vh',
      width: '40%',
    },
    opisZrnaKrunica: {
      padding: '3rem',
    },
  },
}));

function KrunicaSarbel() {
  const classes = useStyles();
  const { zrno, trenutnaKrunica, aktivnaZemlja } = storeKrunica;
  const { uImeOcaSina, krunice } = aktivnaZemlja;

  console.log('zrno=', zrno);
  return (
    <div className={classes.slikaKrunice}>
      <Container>
        {zrno === -1 && <SlikaKrunicaSarbel />}
        {zrno === 0 && (
          <div className={classes.opisIsus}>
            <div className={classes.opisZrnaKrunica}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.medaljica}
            </div>
            <div></div>
            {uImeOcaSina}
            <div></div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.naPocetku}
            <Amen />
          </div>
        )}
        {zrno === 1 && (
          <div className={classes.opisIsus}>
            <div className={classes.bijeloZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.bijeloZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.oceIstine}
          </div>
        )}
        {zrno === 2 && (
          <div>
            <div className={classes.opisZrnaKrunica}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crnoZrno}
            </div>
            <OceNas />
          </div>
        )}
        {zrno === 3 && (
          <div className={classes.opisIsus}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {
              krunice.find((k) => k.value === trenutnaKrunica)
                ?.zavijetSiromastvo
            }
            <div>†</div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 4 && (
          <div className={classes.opisIsus}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 5 && (
          <div className={classes.opisIsus}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 6 && (
          <div>
            <div className={classes.opisZrnaKrunica}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crnoZrno}
            </div>
            <OceNas />
          </div>
        )}
        {zrno === 7 && (
          <div className={classes.opisIsus}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.zavijetCistoca}
            <div>†</div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 8 && (
          <div className={classes.opisIsus}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 9 && (
          <div className={classes.opisIsus}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 10 && (
          <div>
            <div className={classes.opisZrnaKrunica}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crnoZrno}
            </div>
            <OceNas />
          </div>
        )}
        {zrno === 11 && (
          <div className={classes.opisIsus}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {
              krunice.find((k) => k.value === trenutnaKrunica)
                ?.zavijetPoslusnost
            }
            <div>†</div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 12 && (
          <div className={classes.opisIsus}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 13 && (
          <div className={classes.opisIsus}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 14 && (
          <div>
            <div className={classes.opisZrnaKrunica}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crnoZrno}
            </div>
            <OceNas />
          </div>
        )}
        {zrno === 15 && (
          <div className={classes.opisIsus}>
            <div className={classes.bijeloZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.bijeloZrno}
            </div>
            {
              krunice.find((k) => k.value === trenutnaKrunica)
                ?.zavijetEuharistija
            }
            <div>†</div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 16 && (
          <div className={classes.opisIsus}>
            <div className={classes.bijeloZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.bijeloZrno}
            </div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 17 && (
          <div className={classes.opisIsus}>
            <div className={classes.bijeloZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.bijeloZrno}
            </div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 18 && (
          <div>
            <div className={classes.opisZrnaKrunica}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crnoZrno}
            </div>
            <OceNas />
          </div>
        )}
        {zrno === 19 && (
          <div className={classes.opisIsus}>
            <div className={classes.plavoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.plavoZrno}
            </div>
            {
              krunice.find((k) => k.value === trenutnaKrunica)
                ?.zavijetDjeviciMariji
            }
            <div>†</div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 20 && (
          <div className={classes.opisIsus}>
            <div className={classes.plavoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.plavoZrno}
            </div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 21 && (
          <div className={classes.opisIsus}>
            <div className={classes.plavoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.plavoZrno}
            </div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 22 && (
          <div className={classes.opisIsus}>
            <div className={classes.opisZrnaKrunica}>
              {
                krunice.find((k) => k.value === trenutnaKrunica)
                  ?.zavrsnaMolitvaZrno
              }
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.zavrsnaMolitva1}
            <Amen />
            {krunice.find((k) => k.value === trenutnaKrunica)?.zavrsnaMolitva2}
          </div>
        )}
      </Container>
    </div>
  );
}

export default observer(KrunicaSarbel);
