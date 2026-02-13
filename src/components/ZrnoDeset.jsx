import { observer } from 'mobx-react';
import { Fragment } from 'react';
import { makeStyles } from '@mui/styles';
import { storeKrunica } from '../store/KrunicaStore';
import ZdravoMarijaPocetak from './ZdravoMarijaPocetak';
import ZdravoMarijaKraj from './ZdravoMarijaKraj';
import SlavaOcu from './SlavaOcu';
import Amen from './Amen';
import OmojIsuse from './OmojIsuse';

const useStyles = makeStyles((theme) => ({
  opisMolitve: {
    justifyContent: 'space-between',
    // margin: ' auto',
    fontSize: '1.6rem',
    textAlign: 'center',
    lineHeight: '1.2',
    [theme.breakpoints.up('sm')]: {
      color: '#093145',
      fontSize: '2rem',
    },
  },
  zeleno: {
    marginTop: '0.5rem',
    margin: ' auto',
    fontSize: '1.6rem',
    color: '#1b921b;',
    [theme.breakpoints.up('sm')]: {
      color: '#093145',
      fontSize: '2rem',
    },
  },
  roza: {
    marginTop: '0.5rem',
    margin: ' auto',
    fontSize: '1.6rem',
    color: '#924b1b',
    [theme.breakpoints.up('sm')]: {
      color: '#093145',
      fontSize: '2rem',
    },
  },
}));

function ZrnoDeset() {
  const classes = useStyles();
  const { aktivnaZemlja, zrno, aktivnoOtajstvo, trenutnaKrunica } =
    storeKrunica;

  return (
    <Fragment>
      <div className={classes.opisMolitve}>
        <ZdravoMarijaPocetak />
        <div
          className={
            trenutnaKrunica === 'gospa' ? classes.zeleno : classes.roza
          }
        >
          {zrno === 16 &&
            trenutnaKrunica === 'rita' &&
            aktivnaZemlja.prvaDeseticaRita}
          {aktivnoOtajstvo === 'otajstvoZalosno' &&
            trenutnaKrunica === 'gospa' &&
            zrno === 16 &&
            aktivnaZemlja.prvaDeseticaZalosna}
          {aktivnoOtajstvo === 'otajstvoSlavno' &&
            trenutnaKrunica === 'gospa' &&
            zrno === 16 &&
            aktivnaZemlja.prvaDeseticaSlavna}
          {aktivnoOtajstvo === 'otajstvoRadosna' &&
            trenutnaKrunica === 'gospa' &&
            zrno === 16 &&
            aktivnaZemlja.prvaDeseticaRadosna}
          {aktivnoOtajstvo === 'otajstvoSvjetla' &&
            trenutnaKrunica === 'gospa' &&
            zrno === 16 &&
            aktivnaZemlja.prvaDeseticaSvjetla}
          {zrno === 27 &&
            trenutnaKrunica === 'rita' &&
            aktivnaZemlja.drugaDeseticaRita}
          {aktivnoOtajstvo === 'otajstvoZalosno' &&
            trenutnaKrunica === 'gospa' &&
            zrno === 27 &&
            aktivnaZemlja.drugaDeseticaZalosna}
          {aktivnoOtajstvo === 'otajstvoSlavno' &&
            trenutnaKrunica === 'gospa' &&
            zrno === 27 &&
            aktivnaZemlja.drugaDeseticaSlavna}
          {aktivnoOtajstvo === 'otajstvoRadosna' &&
            trenutnaKrunica === 'gospa' &&
            zrno === 27 &&
            aktivnaZemlja.drugaDeseticaRadosna}
          {aktivnoOtajstvo === 'otajstvoSvjetla' &&
            trenutnaKrunica === 'gospa' &&
            zrno === 27 &&
            aktivnaZemlja.drugaDeseticaSvjetla}
          {zrno === 38 &&
            trenutnaKrunica === 'rita' &&
            aktivnaZemlja.trecaDeseticaRita}
          {aktivnoOtajstvo === 'otajstvoZalosno' &&
            trenutnaKrunica === 'gospa' &&
            zrno === 38 &&
            aktivnaZemlja.trecaDeseticaZalosna}
          {aktivnoOtajstvo === 'otajstvoSlavno' &&
            trenutnaKrunica === 'gospa' &&
            zrno === 38 &&
            aktivnaZemlja.trecaDeseticaSlavna}
          {aktivnoOtajstvo === 'otajstvoRadosna' &&
            zrno === 38 &&
            aktivnaZemlja.trecaDeseticaRadosna}
          {aktivnoOtajstvo === 'otajstvoSvjetla' &&
            trenutnaKrunica === 'gospa' &&
            zrno === 38 &&
            aktivnaZemlja.trecaDeseticaSvjetla}
          {zrno === 49 &&
            trenutnaKrunica === 'rita' &&
            aktivnaZemlja.cetvrtaDeseticaRita}
          {aktivnoOtajstvo === 'otajstvoZalosno' &&
            trenutnaKrunica === 'gospa' &&
            zrno === 49 &&
            aktivnaZemlja.cetvrtaDeseticaZalosna}
          {aktivnoOtajstvo === 'otajstvoSlavno' &&
            trenutnaKrunica === 'gospa' &&
            zrno === 49 &&
            aktivnaZemlja.cetvrtaDeseticaSlavna}
          {aktivnoOtajstvo === 'otajstvoRadosna' &&
            trenutnaKrunica === 'gospa' &&
            zrno === 49 &&
            aktivnaZemlja.cetvrtaDeseticaRadosna}
          {aktivnoOtajstvo === 'otajstvoSvjetla' &&
            trenutnaKrunica === 'gospa' &&
            zrno === 49 &&
            aktivnaZemlja.cetvrtaDeseticaSvjetla}
          {zrno === 60 &&
            trenutnaKrunica === 'rita' &&
            aktivnaZemlja.petaDeseticaRita}
          {aktivnoOtajstvo === 'otajstvoZalosno' &&
            trenutnaKrunica === 'gospa' &&
            zrno === 60 &&
            aktivnaZemlja.petaDeseticaZalosna}
          {aktivnoOtajstvo === 'otajstvoSlavno' &&
            trenutnaKrunica === 'gospa' &&
            zrno === 60 &&
            aktivnaZemlja.petaDeseticaSlavna}
          {aktivnoOtajstvo === 'otajstvoRadosna' &&
            trenutnaKrunica === 'gospa' &&
            zrno === 60 &&
            aktivnaZemlja.petaDeseticaRadosna}
          {aktivnoOtajstvo === 'otajstvoSvjetla' &&
            trenutnaKrunica === 'gospa' &&
            zrno === 60 &&
            aktivnaZemlja.petaDeseticaSvjetla}
        </div>
        <ZdravoMarijaKraj />
        <Amen />
        <SlavaOcu />
        <OmojIsuse />
      </div>
    </Fragment>
  );
}

export default observer(ZrnoDeset);
