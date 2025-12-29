import Foundation
import StoreKit
import React

@objc(IAPManager)
class IAPManager: NSObject {

    @objc
    func fetchProducts(_ productIDs: [String], resolver: @escaping RCTPromiseResolveBlock, rejecter: @escaping RCTPromiseRejectBlock) {
        Task {
            do {
                let products = try await Product.products(for: productIDs)
                let mapped = products.map { product in
                    return [
                        "id": product.id,
                        "title": product.displayName,
                        "description": product.description,
                        "price": product.displayPrice
                    ]
                }
                resolver(mapped)
            } catch {
                rejecter("FETCH_ERROR", error.localizedDescription, error)
            }
        }
    }

    @objc
    func purchaseProduct(_ productID: String, resolver: @escaping RCTPromiseResolveBlock, rejecter: @escaping RCTPromiseRejectBlock) {
        Task {
            do {
                let products = try await Product.products(for: [productID])
                guard let product = products.first else {
                    rejecter("NOT_FOUND", "Product not found", nil)
                    return
                }
                
                let result = try await product.purchase()
                
                switch result {
                case .success(let verification):
                    let transaction = try verification.payloadValue
                    await transaction.finish()
                    resolver([
                        "productId": productID,
                        "transactionId": String(transaction.id)
                    ])
                case .userCancelled:
                    rejecter("CANCELLED", "Purchase cancelled by user", nil)
                default:
                    rejecter("FAILED", "Purchase failed", nil)
                }
            } catch {
                rejecter("PURCHASE_ERROR", error.localizedDescription, error)
            }
        }
    }

    @objc
    func restorePurchases(_ resolver: @escaping RCTPromiseResolveBlock, rejecter: @escaping RCTPromiseRejectBlock) {
        Task {
            do {
                var restoredProducts: [[String: Any]] = []
                for await result in Transaction.currentEntitlements {
                    if case .verified(let transaction) = result {
                        restoredProducts.append([
                            "productId": transaction.productID,
                            "transactionId": String(transaction.id)
                        ])
                    }
                }
                resolver(restoredProducts)
            } catch {
                rejecter("RESTORE_ERROR", error.localizedDescription, error)
            }
        }
    }
    
    @objc
    static func requiresMainQueueSetup() -> Bool {
        return false
    }
}