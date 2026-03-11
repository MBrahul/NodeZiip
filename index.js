import cluster from 'node:cluster';
import os from 'node:os';

const totalCPUs = os.availableParallelism();

if(cluster.isPrimary){
    for(let i = 1;i<totalCPUs;i++){
        cluster.fork();
    }
}
else{
    import('./server.js');
}

