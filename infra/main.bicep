targetScope = 'resourceGroup'

param location string = 'uksouth'
param adminUsername string
param sshPublicKey string

module network './network.bicep' = {
  name: 'networkDeployment'

  params: {
    location: location
  }
}

module storage './storage.bicep' = {
  name: 'storageDeployment'

  params: {
    location: location
  }
}

module vm './vm.bicep' = {
  name: 'vmDeployment'

  params: {
    location: location
    subnetId: network.outputs.subnetId
    adminUsername: adminUsername
    sshPublicKey: sshPublicKey
  }
}

output vmPublicIp string = vm.outputs.publicIp

output storageAccountName string = storage.outputs.storageAccountName
