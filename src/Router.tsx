import { Navigate, Route, Routes } from 'react-router-dom'
import NotFound from './pages/NotFound'
import { Home } from './pages/Home'
import { Contact } from './pages/Contact'
import { News1 } from './pages/News/News1'
import { News2 } from './pages/News/News2'
import { News3 } from './pages/News/News3'
import { NewsDynamic } from './pages/News/NewsDynamic'
import { NewsArchive } from './pages/News/Archive'
import { CPGG } from './pages/CPGG'
import { CPGG2 } from './pages/CPGG2'
import { History } from './pages/History'
import { Former } from './pages/History/FormerHeaders'
import { HistoryPdfViewer } from './pages/History/PdfViewer'
import { Instituto } from './pages/History/Instituto'
import { DocumentosSede } from './pages/History/DocumentosSede'
import { Institution } from './pages/Institution'

import { Researchers } from './pages/Researchers'
import { DynamicResearcher } from './pages/Researchers/DynamicResearcher'
  import { Alanna } from './pages/Researchers/Personal_pages/Alanna'
  import { Alexandre } from './pages/Researchers/Personal_pages/Alexandre'
  import { Alexsandro } from './pages/Researchers/Personal_pages/Alexsandro'
  import { Alice } from './pages/Researchers/Personal_pages/Alice'
  import { Marcos2 } from './pages/Researchers/Personal_pages/Marcos2'
  import { Angela } from './pages/Researchers/Personal_pages/Angela'
  import { AnaV } from './pages/Researchers/Personal_pages/AnaV'
  import { Aroldo } from './pages/Researchers/Personal_pages/Aroldo'
  import { Arthur } from './pages/Researchers/Personal_pages/Arthur'
  import { Camila } from './pages/Researchers/Personal_pages/Camila'
  import { Carlson } from './pages/Researchers/Personal_pages/Carlson'
  import { Edson } from './pages/Researchers/Personal_pages/Edson'
  import { Eduardo } from './pages/Researchers/Personal_pages/Eduardo'
  import { Haroldo } from './pages/Researchers/Personal_pages/Haroldo'
  import { Joelson } from './pages/Researchers/Personal_pages/Joelson'
  import { Johildo } from './pages/Researchers/Personal_pages/Johildo'
  import { Landim}  from './pages/Researchers/Personal_pages/Landim'
  import { LCesar } from './pages/Researchers/Personal_pages/LCesar'
  import { LRogerio } from './pages/Researchers/Personal_pages/LRogerio'
  import { Marcos } from './pages/Researchers/Personal_pages/Marcos'
  import { MZucchi } from './pages/Researchers/Personal_pages/MZucchi'
  import { Porsani } from './pages/Researchers/Personal_pages/Porsani'
  import { RicardoM } from './pages/Researchers/Personal_pages/RicardoM'
  import { Reynam } from './pages/Researchers/Personal_pages/Reynam'
  import { Ruy } from './pages/Researchers/Personal_pages/Ruy'
  import { Simone } from './pages/Researchers/Personal_pages/Simone'
  import { Susana } from './pages/Researchers/Personal_pages/Susana'
  import { Suzan } from './pages/Researchers/Personal_pages/Suzan'
  import { Wilson } from './pages/Researchers/Personal_pages/Wilson'
  import { Jailma } from './pages/Researchers/Personal_pages/Jailma'
  import { Marilia } from './pages/Researchers/Personal_pages/Marilia'

import { Coordination } from './pages/Coordination'
import { Technicians } from './pages/Technicians'
import { Recipes } from './pages/Recipes'
import { Calendars } from './pages/Recipes/Calendars'
import { GmtCodes } from './pages/Recipes/GmtCodes'
import { Map } from './pages/Map'
import { Sign } from './pages/Sign'
import { Login } from './pages/Login'
import { ResetPassword } from './pages/ResetPassword'
import { Register } from './pages/Register'
import { Registration } from './pages/Registration'
import { EmailConfirmed } from './pages/EmailConfirmed'
import { Production } from './pages/Production'
import { Spaces } from './pages/Spaces'
import { Labs } from './pages/Labs'
import { Laiga } from './pages/Labs/Laiga'
import { DynamicLab } from './pages/Labs/DynamicLab'
import { RF } from './pages/Labs/Laiga/ReservationForm'
import { LaigaReceipt } from './pages/Labs/Laiga/Receipt'
import { LaigaSuccess } from './pages/Labs/Laiga/Success'
import { RepositorioLogin } from './pages/Labs/Laiga/Repositorio/Login'
import { RepositorioHome } from './pages/Labs/Laiga/Repositorio'
import { RepositorioFolder } from './pages/Labs/Laiga/Repositorio/Folder'
import { Lagep } from './pages/Labs/Lagep'
import { Lamod } from './pages/Labs/Lamod'
import { LamodRF } from './pages/Labs/Lamod/ReservationForm'
import { LtmRx } from './pages/Labs/LtmRx'
import { Lemar } from './pages/Labs/Lemar'
import { LabFis } from './pages/Labs/LabFis'
import { LemarRF } from './pages/Labs/Lemar/ReservationForm'
import { LemarSuccess } from './pages/Labs/Lemar/Success'
import { Auditory } from './pages/Spaces/Auditory'
import { MeetingRoom } from './pages/Spaces/MeetingRoom'
import { RA } from './pages/Reservations/ReservationAuditory'
import { MR } from './pages/Reservations/ReservationMeetingRoom'
import { Success } from './pages/Reservations/Success'
import { Receipt } from './pages/Reservations/Receipt'
import { Successlab } from './pages/Labs/Successlab'


import { Regulations } from './pages/Regulations'
import { Photos } from './pages/Photos'
import { Years } from './pages/Photos/Years' 
import { HP } from './pages/HistoricalPhotos'
import {ICG } from './pages/HistoricalPhotos/ICG'
import {Latin } from './pages/HistoricalPhotos/LatinAmerican'
import { Yeda } from './pages/HistoricalPhotos/Yeda'
import {BlockE } from './pages/HistoricalPhotos/BlockE'
import { FirstMeeting } from './pages/Photos/FirstMeeting'
import { EventPhotos } from './pages/Photos/Event/EventPhotos'
import { EventManager } from './pages/Photos/EventManager'
import { Adm } from './pages/Adm'
import { TI } from './pages/Adm/TI'
import { Secretaria } from './pages/Adm/Secretaria'
import { Coordenacao } from './pages/Adm/Coordenacao'
import { CoordenacaoDashboard } from './pages/Adm/Coordenacao/Dashboard'
import { UsuariosAdmin } from './pages/Adm/Coordenacao/Usuarios'
import { PesquisadoresAdmin } from './pages/Adm/Coordenacao/Pesquisadores'
import { LaboratoriosAdmin } from './pages/Adm/Coordenacao/Laboratorios'
import { ReservasAdmin } from './pages/Adm/Coordenacao/Reservas'
import { EquipamentosLaiga } from './pages/Adm/Coordenacao/EquipamentosLaiga'
import { EquipamentosLabs } from './pages/Adm/Coordenacao/EquipamentosLabs'
import { RepairStats } from './pages/Adm/RepairStats'
import { ResearchProjects } from './pages/ResearchProjects'
import { ProductivityReports } from './pages/ProductivityReports'
import { ProductivityReportViewer } from './pages/ProductivityReports/Viewer'
import { RepairsServices } from './pages/Repairs'
import { Panorama360 } from './pages/Panorama360'
import { Solicitacoes } from './pages/Solicitacoes'
import { SobreNos } from './pages/SobreNos'
import { InstituicaoMobile } from './pages/Institution/InstituicaoMobile'
import { PessoalMobile } from './pages/Pessoal/PessoalMobile'
import { TCCGeofisica } from './pages/TCCGeofisica'
import { Atas } from './pages/Atas'
import { SeniorResearchers } from './pages/SeniorResearchers'
import { AccessGuard } from './components/AccessGuard'
import { AccessManagement } from './pages/Adm/Acessos'
import { AdminWorkspace } from './pages/Adm/Acessos/Workspace'

export function Router() {
  return (
    <Routes>
      <Route path='/'>
        <Route path='/' element={<Home />} />
        <Route path='/Contact' element={<Contact />} />
        <Route path='/News/News1' element={<News1 />} />
        <Route path='/News/News2' element={<News2 />} />
        <Route path='/News/News3' element={<News3 />} />
        <Route path='/News/Archive' element={<NewsArchive />} />
        <Route path='/News/:archiveNumber' element={<NewsDynamic />} />

        <Route path='/researchers' element={<Researchers />} />
        <Route path='/researchers/dynamic/:id' element={<DynamicResearcher />} />
        <Route path='/researchers/personal/Alanna' element={<Alanna />} />
        <Route path='/researchers/personal/Alexandre' element={<Alexandre />} />
        <Route path='/researchers/personal/Alexsandro' element={<Alexsandro />} />
        <Route path='/researchers/personal/Alice' element={<Alice />} />
        <Route path='/researchers/personal/Marcos2' element={<Marcos2 />} />
        <Route path='/researchers/personal/Angela' element={<Angela />} />
        <Route path='/researchers/personal/AnaV' element={<AnaV />} />
        <Route path='/researchers/personal/Aroldo' element={<Aroldo />} />
        <Route path='/researchers/personal/Arthur' element={<Arthur />} />
        <Route path='/researchers/personal/Camila' element={<Camila />} />
        <Route path='/researchers/personal/Carlson' element={<Carlson />} />
        <Route path='/researchers/personal/Edson' element={<Edson />} />
        <Route path='/researchers/personal/Eduardo' element={<Eduardo />} />
        <Route path='/researchers/personal/Haroldo' element={<Haroldo />} />
        <Route path='/researchers/personal/Jailma' element={<Jailma />} />
        <Route path='/researchers/personal/Joelson' element={<Joelson />} />
        <Route path='/researchers/personal/Johildo' element={<Johildo />} />
        <Route path='/researchers/personal/Landim' element={<Landim />} />
        <Route path='/researchers/personal/LCesar' element={<LCesar />} />
        <Route path='/researchers/personal/LRogerio' element={<LRogerio />} />
        <Route path='/researchers/personal/Marcos' element={<Marcos />} />
        <Route path='/researchers/personal/Marilia' element={<Marilia />} />
        <Route path='/researchers/personal/MZucchi' element={<MZucchi />} />
        <Route path='/researchers/personal/Porsani' element={<Porsani />} />
        <Route path='/researchers/personal/RicardoM' element={<RicardoM />} />
        <Route path='/researchers/personal/Reynam' element={<Reynam />} />
        <Route path='/researchers/personal/Ruy' element={<Ruy />} />
        <Route path='/researchers/personal/Simone' element={<Simone />} />
        <Route path='/researchers/personal/Susana' element={<Susana />} />
        <Route path='/researchers/personal/Suzan' element={<Suzan />} />
        <Route path='/researchers/personal/Wilson' element={<Wilson />} />

        <Route path='/senior-researchers' element={<SeniorResearchers />} />
        <Route path='/coordination' element={<Coordination />} />
        <Route path='/technicians' element={<Technicians />} />
         <Route path='/recipes' element={<Recipes />} />
         <Route path='/recipes/calendars' element={<Calendars />} />
         <Route path='/recipes/gmt-codes' element={<GmtCodes />} />
         <Route path='/map' element={<Map />} />
         <Route path='/sign' element={<Sign />} />
        <Route path='/login' element={<Login />} />
        <Route path='/reset-password' element={<ResetPassword />} />
        <Route path='/register' element={<Register />} />
        <Route path='/registration' element={<Registration />} />
        <Route path='/email-confirmed' element={<EmailConfirmed />} />
        <Route path='/institution' element={<Institution />} />
        <Route path='/cpgg' element={<CPGG />} />
        <Route path='/cpgg2' element={<CPGG2 />} />
        <Route path='/history' element={<History />} />
        <Route path='/history/Former' element={<Former />} />
        <Route path='/history/view' element={<HistoryPdfViewer />} />
        <Route path='/history/Instituto' element={<Instituto />} />
        <Route path='/history/DocumentosSede' element={<DocumentosSede />} />
        <Route path='/production' element={<Production />} />
         <Route path='/spaces' element={<Spaces />} />
         <Route path='/labs' element={<Labs />} />
         <Route path='/labs/laiga' element={<Laiga />} />
         <Route path='/labs/labfir' element={<LabFis />} />
         <Route path='/labs/labfis' element={<Navigate to='/labs/labfir' replace />} />
         <Route path='/labs/:acronym' element={<DynamicLab />} />

         <Route path='/labs/laiga/reservation-form' element={<RF />} />
         <Route path='/labs/laiga/receipt' element={<LaigaReceipt />} />
         <Route path='/labs/laiga/success' element={<LaigaSuccess />} />
         <Route path='/labs/laiga/repositorio/login' element={<RepositorioLogin />} />
         <Route path='/labs/laiga/repositorio' element={<RepositorioHome />} />
         <Route path='/labs/laiga/repositorio/pasta/:folderId' element={<RepositorioFolder />} />
         <Route path='/labs/lagep' element={<Lagep />} />
         <Route path='/labs/lamod' element={<Lamod />} />
         <Route path='/labs/lamod/reservation-form' element={<LamodRF />} />
         <Route path='/labs/ltm-rx' element={<LtmRx />} />
         <Route path='/labs/lemar' element={<Lemar />} />
         <Route path='/labs/lemar/reservation-form' element={<LemarRF />} />
         <Route path='/labs/lemar/success' element={<LemarSuccess />} />
         <Route path='/labs/successlab' element={<Successlab />} />
         <Route path='/spaces/auditory' element={<Auditory />} />
         <Route path='/spaces/meeting-room' element={<MeetingRoom />} />
         <Route path='/reservations/reservation-auditory' element={<RA />} />
         <Route path='/reservations/reservation-meeting-room' element={<MR />} />
         <Route path='/reservations/success' element={<Success />} />
         <Route path='/reservations/receipt' element={<Receipt />} />
         <Route path='/repairs-services' element={<RepairsServices />} />
         <Route path='/panorama-360' element={<Panorama360 />} />
         <Route path='/solicitacoes' element={<Solicitacoes />} />
         <Route path='/sobre-nos' element={<SobreNos />} />
         <Route path='/instituicao-mobile' element={<InstituicaoMobile />} />
         <Route path='/pessoal-mobile' element={<PessoalMobile />} />
         <Route path='/tcc-geofisica' element={<TCCGeofisica />} />
         <Route path='/Regulations' element={<Regulations />} />
         <Route path='/atas' element={<Atas />} />
         <Route path='/research-projects' element={<ResearchProjects />} />
         <Route path='/productivity-reports' element={<ProductivityReports />} />
         <Route path='/productivity-reports/:id' element={<ProductivityReportViewer />} />
         <Route path='/Photos' element={<Photos />} />
        <Route path='/Photos/HistoricalPhotos' element={<HP />} />  
        <Route path='/Photos/HistoricalPhotos/Yeda' element={<Yeda />} />  
        <Route path='/Photos/HistoricalPhotos/BlockE' element={<BlockE />} />  
        <Route path='/Photos/HistoricalPhotos/ICG' element={<ICG />} />  
        <Route path='/Photos/HistoricalPhotos/LatinAmerican' element={<Latin />} />  
         <Route path='/Photos/HistoricalPhotos/Album/:id' element={<EventPhotos />} />
         <Route path='/Photos/Years' element={<Years />} /> 
         <Route path='/Photos/FirstMeeting' element={<FirstMeeting />} />
         <Route path='/Photos/Event/:id' element={<EventPhotos />} />
         <Route path='/Photos/EventManager' element={<EventManager />} />
         <Route path='/Upload' element={<Adm />} />
         <Route path='/adm' element={<Adm />} />
         <Route path='/adm/ti' element={<TI />} />
         <Route path='/adm/coordenacao' element={<Coordenacao />} />
         <Route path='/adm/painel' element={<AccessGuard><AdminWorkspace /></AccessGuard>} />
         <Route path='/adm/acessos' element={<AccessGuard permission="access"><AccessManagement /></AccessGuard>} />
         <Route path='/adm/coordenacao/dashboard' element={<AccessGuard><CoordenacaoDashboard /></AccessGuard>} />
         <Route path='/adm/coordenacao/usuarios' element={<AccessGuard permission="people"><UsuariosAdmin /></AccessGuard>} />
         <Route path='/adm/coordenacao/pesquisadores' element={<AccessGuard permission="people"><PesquisadoresAdmin /></AccessGuard>} />
         <Route path='/adm/coordenacao/laboratorios' element={<AccessGuard permission="laboratories"><LaboratoriosAdmin /></AccessGuard>} />
         <Route path='/adm/coordenacao/reservas' element={<AccessGuard permission="reservations"><ReservasAdmin /></AccessGuard>} />
         <Route path='/adm/coordenacao/equipamentos-laiga' element={<AccessGuard permission="equipment"><EquipamentosLaiga /></AccessGuard>} />
         <Route path='/adm/coordenacao/equipamentos-labs' element={<AccessGuard permission="equipment"><EquipamentosLabs /></AccessGuard>} />
         <Route path='/adm/repair-stats' element={<AccessGuard permission="reservations"><RepairStats /></AccessGuard>} />
         <Route path='/adm/secretaria' element={<Secretaria />} />

        <Route path='*' element={<NotFound />} />
      </Route>
    </Routes>
  )
}
