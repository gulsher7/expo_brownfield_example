//
//  ContentView.swift
//  NativeiOS
//
//  Created by Gulsher on 10/03/26.
//

import SwiftUI


struct ContentView: View {
    @State private var openRN = false
    
    var body: some View {
        
        
        NavigationStack {
            VStack {
                Button("Open RN") {
                    openRN = true
                }.padding()
                    .background(.blue)
                    .foregroundColor(.white)
                    .cornerRadius(10)
            }.navigationDestination(isPresented: $openRN){
                RNScreen()
            }
            
        }
    }
}

