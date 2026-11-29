import { observer } from 'mobx-react';
import { Container } from '@mui/material';
import { makeStyles } from '@mui/styles';

import { storeKrunica } from '../store/KrunicaStore';
import OceNas from './OceNas';
import SlikaKrunicaDuseUCistilistu from './slike/SlikaKrunicaDuseUCistilistu';
import ZdravoMarijaPocetak from './ZdravoMarijaPocetak';
import ZdravoMarijaKraj from './ZdravoMarijaKraj';
import Amen from './Amen';
import ApostolskoVjerovanje from './ApostolskoVjerovanje';
import { getColor } from '../store/boje';
import SlavaOcu from './SlavaOcu';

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
  ruzicastoZrno: {
    color: 'pink',
    fontStyle: 'italic',
    fontSize: '1rem',
    marginTop: '1rem',
    justifyContent: 'center',
    marginBottom: '1rem',
    textAlign: 'center',
  },
  svijetloPlavoZrno: {
    color: 'cyan',
    fontStyle: 'italic',
    fontSize: '1rem',
    marginTop: '1rem',
    justifyContent: 'center',
    marginBottom: '1rem',
    textAlign: 'center',
  },
  zlatnoZrno: {
    color: 'gold',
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
  opis: {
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

function KrunicaDuseUCistilistu() {
  const classes = useStyles();
  const { zrno, trenutnaKrunica, aktivnaZemlja } = storeKrunica;
  const { krunice, uImeOcaSina } = aktivnaZemlja;

  console.log('zrno=', zrno);
  return (
    <div className={classes.slikaKrunice}>
      <Container>
        {zrno === -1 && <SlikaKrunicaDuseUCistilistu />}
        {zrno === 0 && (
          <div className={classes.opis}>
            <div className={classes.opisZrnaKrunica}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.kriz}
            </div>
            <div></div>
            <ApostolskoVjerovanje />
          </div>
        )}
        {zrno === 1 && (
          <div className={classes.opis}>
            <div className={classes.zlatnoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.zlatnoZrno}
            </div>
            <OceNas />
          </div>
        )}
        {zrno === 2 && (
          <div className={classes.opis}>
            <div className={classes.bijeloZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.bijeloZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.castSviSveti}
            <SlavaOcu />
          </div>
        )}
        {zrno === 3 && (
          <div className={classes.opis}>
            <div className={classes.svijetloPlavoZrno}>
              {
                krunice.find((k) => k.value === trenutnaKrunica)
                  ?.svijetloPlavoZrno
              }
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.castMihael}
            <SlavaOcu />
          </div>
        )}
        {zrno === 4 && (
          <div className={classes.opis}>
            <div className={classes.ruzicastoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.ruzicastoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.castAndelCuvar}
            <SlavaOcu />
          </div>
        )}
        {zrno === 5 && (
          <div className={classes.opis}>
            <div className={classes.bijeloZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.medaljica}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.medaljicaText}
          </div>
        )}
        {zrno === 6 && (
          <div className={classes.opis}>
            <div className={classes.plavoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.plavoZrno}
            </div>
            <div className={classes.opis}></div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.krepost01}
            <div className={classes.opis}></div>
            <div></div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 7 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 8 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 9 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 10 && (
          <div className={classes.opis}>
            <div className={classes.plavoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.plavoZrno}
            </div>

            <div className={classes.opis}></div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.krepost02}
            <div className={classes.opis}></div>
            <div></div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 11 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 12 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 13 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 14 && (
          <div className={classes.opis}>
            <div className={classes.plavoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.plavoZrno}
            </div>
            <div className={classes.opis}></div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.krepost03}
            <div className={classes.opis}></div>
            <div></div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 15 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 16 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 17 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 18 && (
          <div className={classes.opis}>
            <div className={classes.plavoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.plavoZrno}
            </div>
            <div className={classes.opis}></div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.krepost04}
            <div className={classes.opis}></div>
            <div></div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 19 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 20 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 21 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 22 && (
          <div className={classes.opis}>
            <div className={classes.plavoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.plavoZrno}
            </div>
            <div className={classes.opis}></div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.krepost05}
            <div className={classes.opis}></div>
            <div></div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 23 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 24 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 25 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 26 && (
          <div className={classes.opis}>
            <div className={classes.plavoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.plavoZrno}
            </div>
            <div className={classes.opis}></div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.krepost06}
            <div className={classes.opis}></div>
            <div></div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 27 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 28 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 29 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 30 && (
          <div className={classes.opis}>
            <div className={classes.plavoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.plavoZrno}
            </div>
            <div className={classes.opis}></div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.krepost07}
            <div className={classes.opis}></div>
            <div></div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 31 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 32 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 33 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 34 && (
          <div className={classes.opis}>
            <div className={classes.plavoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.plavoZrno}
            </div>
            <div className={classes.opis}></div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.krepost08}
            <div className={classes.opis}></div>
            <div></div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 35 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 36 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 37 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 38 && (
          <div className={classes.opis}>
            <div className={classes.plavoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.plavoZrno}
            </div>
            <div className={classes.opis}></div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.krepost09}
            <div className={classes.opis}></div>
            <div></div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 39 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 40 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 41 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 42 && (
          <div className={classes.opis}>
            <div className={classes.plavoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.plavoZrno}
            </div>
            <div className={classes.opis}></div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.krepost10}
            <div className={classes.opis}></div>
            <div></div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 43 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 44 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 45 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 46 && (
          <div className={classes.opis}>
            <div className={classes.plavoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.plavoZrno}
            </div>
            <div className={classes.opis}></div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.krepost11}
            <div className={classes.opis}></div>
            <div></div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 47 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 48 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 49 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 50 && (
          <div className={classes.opis}>
            <div className={classes.plavoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.plavoZrno}
            </div>
            <div className={classes.opis}></div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.krepost12}
            <div className={classes.opis}></div>
            <div></div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 51 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 52 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 53 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 54 && (
          <div className={classes.opis}>
            <div className={classes.plavoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.plavoZrno}
            </div>
            <div className={classes.opis}></div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.krepost12}
            <div className={classes.opis}></div>
            <div></div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 55 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 56 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 57 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 58 && (
          <div className={classes.opis}>
            <div className={classes.plavoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.plavoZrno}
            </div>
            <div className={classes.opis}></div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.krepost13}
            <div className={classes.opis}></div>
            <div></div>
            <ZdravoMarijaPocetak />
            <div className={classes.gospa}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.vjera}
            </div>
            <ZdravoMarijaKraj />
            <Amen />
          </div>
        )}
        {zrno === 59 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 60 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
          </div>
        )}
        {zrno === 61 && (
          <div className={classes.opis}>
            <div className={classes.crvenoZrno}>
              {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrno}
            </div>
            {krunice.find((k) => k.value === trenutnaKrunica)?.crvenoZrnoText}
            <Amen />
            <strong>{uImeOcaSina}</strong>
            <Amen />
          </div>
        )}
      </Container>
    </div>
  );
}

export default observer(KrunicaDuseUCistilistu);
