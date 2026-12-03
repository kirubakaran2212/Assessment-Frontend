import  { useState } from 'react'
import { HeadersnCards } from '../../components/featureconfiguration/HeadersnCards'
import { Tabs } from '../../components/featureconfiguration/Tabs'
import OrganizationConfigurations from '../../components/featureconfiguration/OrganaizationConfigurations'
import ModuleLibrary from '../../components/featureconfiguration/ModuleLibrary'
import ResourceLimits from '../../components/featureconfiguration/ResourceLimits'
import APIConfigurationPage from '../../components/featureconfiguration/ApiConfiguration'
import BrandingConfiguration from '../../components/featureconfiguration/Branding'

const FeatureConfiguration = () => {
    const [activeTab,setActiveTab] = useState('organization')
    const [searchTerm, setSearchTerm] = useState('')
  

  return (
    <div >
        <HeadersnCards/>
        <Tabs
        activeTab={activeTab}
        setActiveTab={setActiveTab} 
        />
        <div className='mt-4'>{activeTab == 'organization'&& (<OrganizationConfigurations
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        />)}</div>
         <div className='mt-4'>{activeTab == 'module'&& (<ModuleLibrary    
          />
        )}</div>
         <div className='mt-4'>{activeTab == 'resource'&& (<ResourceLimits    
          />
        )}</div>
          <div className='mt-4'>{activeTab == 'api'&& (<APIConfigurationPage
          />
        )}</div>
         <div className='mt-4'>{activeTab == 'brand'&& (<BrandingConfiguration
          />
        )}</div>

    </div>
  )
}

export default FeatureConfiguration