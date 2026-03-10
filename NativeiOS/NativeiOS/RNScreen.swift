//
//  RNScreen.swift
//  NativeiOS
//
//  Created by Gulsher on 10/03/26.
//

//
//  ContentView.swift
//  NativeiOS
//
//  Created by Gulsher on 10/03/26.
//

import SwiftUI
import MyBrownfieldTarget

struct RNScreen: View {
    
    init () {
        
        ReactNativeHostManager.shared.initialize()
        
    }
    
    var body: some View {
        
        ReactNativeView(moduleName: "main")
        
    }
}

