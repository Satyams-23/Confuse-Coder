import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {Lab} from './Lab';
registerRoot(() => <Composition id="lab3d" component={Lab} width={1080} height={1920} fps={30} durationInFrames={234} />);
