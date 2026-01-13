"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

// Extended Data from user uploaded images
const MENU_ITEMS = {
    houseSpecial: [
        {
            id: "hs1",
            title: "3 Classic Roll Special",
            description: "Pick 3 from Classic rolls (Call for more details).",
            price: "$15.99",
            image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=800&auto=format&fit=crop",
            tags: ["Special", "Value"]
        },
        {
            id: "hs2",
            title: "3 Signature Rolls Special",
            description: "Pick any 3 from Signature Menu (Call for more details).",
            price: "$36.95",
            image: "https://images.unsplash.com/photo-1558985250-27a406d64cb3?q=80&w=800&auto=format&fit=crop",
            tags: ["Premium", "Chef's Choice"]
        },
        {
            id: "hs3",
            title: "A. Salmon Set",
            description: "4pcs Salmon Nigiri, 1 Salmon Roll, 1 Alaskan Roll.",
            price: "$17.99",
            image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?q=80&w=800&auto=format&fit=crop",
            tags: ["Salmon Fan", "Raw"]
        },
        {
            id: "hs4",
            title: "B. Tuna Set",
            description: "4pcs Tuna Nigiri, 1 Tuna Roll, 1 Tuna Avocado Roll.",
            price: "$17.99",
            image: "https://images.unsplash.com/photo-1598514983318-2f64f8f4796c?q=80&w=800&auto=format&fit=crop",
            tags: ["Tuna Lover", "Raw"]
        },
        {
            id: "hs5",
            title: "AYCE To-Go",
            description: "2 Classic Rolls, 1 Special Roll, 2 Appetizers from All You Can Eat Menu.",
            price: "$29.99",
            image: "https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=800&auto=format&fit=crop",
            tags: ["Feast", "Popular"]
        }
    ],
    signature: [
        {
            id: "sig1",
            title: "Fire Cracker Roll (6pcs)",
            description: "Roll up deep fried fatty salmon, cream cheese, green onion, crab stick, spicy mayo, eel sauce.",
            price: "From $11.00",
            image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?q=80&w=800&auto=format&fit=crop",
            tags: ["Fried", "Salmon"]
        },
        {
            id: "sig2",
            title: "Crazy Eel Roll (6pcs)",
            description: "Deep fried Eel, Avocado, cream cheese, Onion, spicy mayo, eel sauce.",
            price: "From $11.00",
            image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?q=80&w=800&auto=format&fit=crop",
            tags: ["Eel", "Fried"]
        },
        {
            id: "sig3",
            title: "Crunch Roll (8pcs)",
            description: "Shrimp tempura, avocado, cheese, Top with crunch on top, eel spicy mayo.",
            price: "From $11.95",
            image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=800&auto=format&fit=crop",
            tags: ["Crunch", "Tempura"]
        },
        {
            id: "sig4",
            title: "Dynamite Roll (6pcs)",
            description: "Deep Fried Spicy Tuna, avocado, cheese. W. Spicy crab on top. sauce.",
            price: "From $12.95",
            image: "https://images.unsplash.com/photo-1558985250-27a406d64cb3?q=80&w=800&auto=format&fit=crop",
            tags: ["Spicy", "Deep Fried"]
        },
        {
            id: "sig5",
            title: "Black Dragon Roll (8pcs)",
            description: "Shrimp tempura, cucumber, Top with eel avocado, eel sauce.",
            price: "From $12.95",
            image: "https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?q=80&w=800&auto=format&fit=crop",
            tags: ["Eel", "Tempura"]
        },
        {
            id: "sig6",
            title: "Rainbow Roll (8pcs)",
            description: "Crab meat, avocado, cucumber, Top with salmon, tuna, white fish, avocado.",
            price: "From $12.95",
            image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "Rainbow"]
        },
        {
            id: "sig7",
            title: "Caterpillar Roll (8pcs)",
            description: "Roasted eel, cucumber, crunch Top with sliced avocado, eel sauce.",
            price: "From $12.95",
            image: "https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=800&auto=format&fit=crop",
            tags: ["Eel", "Avocado"]
        },
        {
            id: "sig8",
            title: "Volcano Roll (8pcs)",
            description: "Baked crab meat, cucumber, avocado, Top with spicy fish, eel sauce, green onion.",
            price: "From $12.95",
            image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=800&auto=format&fit=crop",
            tags: ["Baked", "Spicy"]
        },
        {
            id: "sig9",
            title: "Phoenix Roll (8pcs)",
            description: "Deep fried white fish, avocado, cheese Top with cooked shrimp, wasabi mayo, eel sauce.",
            price: "From $14.00",
            image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=800&auto=format&fit=crop",
            tags: ["Cooked", "White Fish"]
        },
        {
            id: "sig10",
            title: "Angel Hair Roll (8pcs)",
            description: "Shrimp tempura, avocado, Top with crab meat, crunch, eel sauce.",
            price: "From $12.95",
            image: "https://images.unsplash.com/photo-1606346853609-54876b5f49c0?q=80&w=800&auto=format&fit=crop",
            tags: ["Tempura", "Crab"]
        },
        {
            id: "sig11",
            title: "Cubs Roll (8pcs)",
            description: "Shrimp tempura, avocado, top with spicy crab, crunch spicy mayo.",
            price: "From $12.95",
            image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop",
            tags: ["Tempura", "Spicy"]
        },
        {
            id: "sig12",
            title: "New Mexican Roll (8pcs)",
            description: "Cooked shrimp, spicy crab, jalapeno, crunch Top avocado, eel sauce, siracha sauce.",
            price: "From $12.95",
            image: "https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=800&auto=format&fit=crop",
            tags: ["Spicy", "Shrimp"]
        },
        {
            id: "sig13",
            title: "Sakura Roll (8pcs)",
            description: "Cooked shrimp, cucumber, crunch, Top with spicy tuna, Siracha chill sauce.",
            price: "From $12.95",
            image: "https://images.unsplash.com/photo-1582450871972-ab5ca641643d?q=80&w=800&auto=format&fit=crop",
            tags: ["Spicy", "Tuna"]
        },
        {
            id: "sig14",
            title: "Chicago Roll (8pcs)",
            description: "Spicy crab cucumber, crunch Top with salmon, avocado.",
            price: "From $12.95",
            image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?q=80&w=800&auto=format&fit=crop",
            tags: ["Salmon", "Spicy"]
        },
        {
            id: "sig15",
            title: "Snow Mountain Roll (8pcs)",
            description: "Tilapia avocado, jalapeno white tuna, tobiko, green onion.",
            price: "From $12.95",
            image: "https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "White Tuna"]
        },
        {
            id: "sig16",
            title: "Mexican Roll (10pcs)",
            description: "Deep fried spicy crab, jalapeno, cheese, avocado, top unagi sauce, spicy mayo.",
            price: "From $13.95",
            image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?q=80&w=800&auto=format&fit=crop",
            tags: ["Deep Fried", "Spicy"]
        },
        {
            id: "sig17",
            title: "Crazy Chicago Roll (10pcs)",
            description: "Deep fried calamari, spicy crab, cream cheese, avocado, Top with Green onion, spicy mayo, eel, sweet chili sauce.",
            price: "From $13.95",
            image: "https://images.unsplash.com/photo-1558985250-27a406d64cb3?q=80&w=800&auto=format&fit=crop",
            tags: ["Deep Fried", "Calamari"]
        },
        {
            id: "sig18",
            title: "Sunset Roll (8pcs)",
            description: "Fresh salmon, tuna, white tuna cucumber & masago on top.",
            price: "From $14.00",
            image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "Assorted"]
        },
        {
            id: "sig19",
            title: "Fire Dragon Roll (8pcs)",
            description: "Baked shrimp tempura, crab meat, cheese, Top with salmon, white fish, special sauce.",
            price: "From $13.95",
            image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=800&auto=format&fit=crop",
            tags: ["Baked", "Tempura"]
        },
        {
            id: "sig20",
            title: "WhiteSox Roll (8pcs)",
            description: "Spicy tuna, jalapeno Top with seared white tuna, yuzu sauce, bonito flakes.",
            price: "From $13.95",
            image: "https://images.unsplash.com/photo-1552611052-cd48437a898b?q=80&w=800&auto=format&fit=crop",
            tags: ["Spicy", "Seared"]
        },
        {
            id: "sig21",
            title: "White Dragon Roll (8pcs)",
            description: "Spicy salmon, avocado Top white seared white tuna, mayo, eel sauce, masago.",
            price: "From $13.95",
            image: "https://images.unsplash.com/photo-1583623025817-d180a4795b29?q=80&w=800&auto=format&fit=crop",
            tags: ["Seared", "Spicy"]
        },
        {
            id: "sig22",
            title: "Red Dragon Roll (8pcs)",
            description: "Spicy tuna, avocado, Top with tuna, spicy mayo.",
            price: "From $13.95",
            image: "https://images.unsplash.com/photo-1582450871972-ab5ca641643d?q=80&w=800&auto=format&fit=crop",
            tags: ["Tuna", "Spicy"]
        },
        {
            id: "sig23",
            title: "Lover Roll (8pcs)",
            description: "Shrimp Tempura, cucumber w. spicy crab, salmon, avocado.",
            price: "From $13.95",
            image: "https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=800&auto=format&fit=crop",
            tags: ["Tempura", "Mixed"]
        },
        {
            id: "sig24",
            title: "Godzilla Roll (10pcs)",
            description: "Shrimp tempura, avocado, cheese, cucumber, spicy crab, Top with crunch, eel sauce, spicy sauce.",
            price: "From $13.95",
            image: "https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?q=80&w=800&auto=format&fit=crop",
            tags: ["Tempura", "Spicy"]
        },
        {
            id: "sig25",
            title: "Monster Roll",
            description: "Soft shell crab tempura, avocado, spicy crab, cucumber, jalapeno, spicy mayo, eel sauce.",
            price: "From $13.95",
            image: "https://images.unsplash.com/photo-1569058242253-92a9c755a293?q=80&w=800&auto=format&fit=crop",
            tags: ["Soft Shell Crab", "Spicy"]
        },
        {
            id: "sig26",
            title: "Hot Angel",
            description: "Shrimp Tempura, crab meat, avocado, Top with Seared spicy crab.",
            price: "From $13.95",
            image: "https://images.unsplash.com/photo-1603133872878-684f57fa0488?q=80&w=800&auto=format&fit=crop",
            tags: ["Tempura", "Seared"]
        },
        {
            id: "sig27",
            title: "FUJI Roll (8pcs)",
            description: "Soy paper wrap tuna, salmon, cucumber, Top with yellow tail, crab meat, jalapeno, chili yuzu sauce.",
            price: "From $13.95",
            image: "https://images.unsplash.com/photo-1599021419847-d8a2063a2e28?q=80&w=800&auto=format&fit=crop",
            tags: ["Soy Paper", "Raw"]
        },
        {
            id: "sig28",
            title: "Double Salmon Roll (8pcs)",
            description: "Spicy salmon, cucumber, crunch Top with salmon, avocado, spicy mayo, masago.",
            price: "From $13.95",
            image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=800&auto=format&fit=crop",
            tags: ["Salmon", "Double"]
        },
        {
            id: "sig29",
            title: "Kimura Roll",
            description: "Smoke salmon, avocado, cheese, W spicy white fish, Crunch.",
            price: "From $13.95",
            image: "https://images.unsplash.com/photo-1569058242253-92a9c755a293?q=80&w=800&auto=format&fit=crop",
            tags: ["Smoke Salmon", "Signature"]
        },
        {
            id: "sig30",
            title: "Maggie Roll",
            description: "Fresh Tilapia, Tuna, avocado, Top seared white Tuna, jalapeno, yuzu chili sauce, masago.",
            price: "From $14.95",
            image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=800&auto=format&fit=crop",
            tags: ["Seared", "Raw"]
        },
        {
            id: "sig31",
            title: "Taylor Roll",
            description: "Shrimp tempura, avocado, with crab mango, apple, mango, mango sauce, eel sauce.",
            price: "From $13.95",
            image: "https://images.unsplash.com/photo-1615485925822-754143093282?q=80&w=800&auto=format&fit=crop",
            tags: ["Fruity", "Tempura"]
        },
        {
            id: "sig32",
            title: "Mango Tang",
            description: "Crab meat, avocado, cucumber with salmon, salmon eggs, mango sauce.",
            price: "From $12.95",
            image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=800&auto=format&fit=crop",
            tags: ["Mango", "Salmon"]
        },
        {
            id: "sig33",
            title: "King Roll",
            description: "Deep fried spicy tuna, ebi shrimp, avocado, cheese, yumyum sauce.",
            price: "From $13.95",
            image: "https://images.unsplash.com/photo-1615485925822-754143093282?q=80&w=800&auto=format&fit=crop",
            tags: ["Deep Fried", "Rich"]
        }
    ],
    classicRolls: [
        {
            id: "cr1",
            title: "Avocado Roll (6pcs)",
            description: "",
            price: "From $4.99",
            image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?q=80&w=800&auto=format&fit=crop",
            tags: ["Vegetarian", "Classic"]
        },
        {
            id: "cr2",
            title: "Cucumber Roll (6pcs)",
            description: "",
            price: "From $4.99",
            image: "https://images.unsplash.com/photo-1558985250-27a406d64cb3?q=80&w=800&auto=format&fit=crop",
            tags: ["Vegetarian", "Classic"]
        },
        {
            id: "cr3",
            title: "Oshiko Roll (6pcs)",
            description: "Pickled radish.",
            price: "From $4.99",
            image: "https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?q=80&w=800&auto=format&fit=crop",
            tags: ["Vegetarian", "Classic"]
        },
        {
            id: "cr4",
            title: "Mushroom Roll (6pcs)",
            description: "",
            price: "From $4.99",
            image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=800&auto=format&fit=crop",
            tags: ["Vegetarian", "Classic"]
        },
        {
            id: "cr5",
            title: "Sweet Potato Roll (8pcs)",
            description: "Deep fried sweet potato tempura, eel sauce.",
            price: "From $5.50",
            image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=800&auto=format&fit=crop",
            tags: ["Vegetarian", "Tempura"]
        },
        {
            id: "cr6",
            title: "AC Roll (8pcs)",
            description: "Avocado and Cucumber.",
            price: "From $5.50",
            image: "https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=800&auto=format&fit=crop",
            tags: ["Vegetarian", "Classic"]
        },
        {
            id: "cr7",
            title: "Tofu Skin Roll (8pcs)",
            description: "Tofu skin, avocado, eel sauce.",
            price: "From $5.50",
            image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=800&auto=format&fit=crop",
            tags: ["Vegetarian", "Classic"]
        },
        {
            id: "cr8",
            title: "A.C.O. Roll (8pcs)",
            description: "Avocado, cucumber, oshiko.",
            price: "From $5.50",
            image: "https://images.unsplash.com/photo-1615485925822-754143093282?q=80&w=800&auto=format&fit=crop",
            tags: ["Vegetarian", "Classic"]
        },
        {
            id: "cr9",
            title: "Creamy Roll",
            description: "Avocado, cucumber, cheese.",
            price: "From $5.50",
            image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=800&auto=format&fit=crop",
            tags: ["Vegetarian", "Cheese"]
        },
        {
            id: "cr10",
            title: "Vegetable Roll (6pcs)",
            description: "Avocado, lettuce, mushroom, tofu skin, mayo sauce.",
            price: "From $6.50",
            image: "https://images.unsplash.com/photo-1606346853609-54876b5f49c0?q=80&w=800&auto=format&fit=crop",
            tags: ["Vegetarian", "Classic"]
        },
        {
            id: "cr11",
            title: "Salmon Roll (6pcs)",
            description: "",
            price: "From $5.50",
            image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "Salmon"]
        },
        {
            id: "cr12",
            title: "Tuna Roll (6pcs)",
            description: "",
            price: "From $5.50",
            image: "https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "Tuna"]
        },
        {
            id: "cr13",
            title: "Yellowtail Roll (6pcs)",
            description: "",
            price: "From $5.50",
            image: "https://images.unsplash.com/photo-1582450871972-ab5ca641643d?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "Yellowtail"]
        },
        {
            id: "cr14",
            title: "White Tuna Roll (6pcs)",
            description: "",
            price: "From $5.50",
            image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "White Tuna"]
        },
        {
            id: "cr15",
            title: "California Roll (8pcs)",
            description: "Crabstick, avocado, cucumber.",
            price: "From $5.50",
            image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=800&auto=format&fit=crop",
            tags: ["Cooked", "Classic"]
        },
        {
            id: "cr16",
            title: "Mango Roll",
            description: "Crabmeat, avocado, mango, sauce.",
            price: "From $5.50",
            image: "https://images.unsplash.com/photo-1534256958597-7fe685cbd745?q=80&w=800&auto=format&fit=crop",
            tags: ["Cooked", "Accessory"]
        },
        {
            id: "cr17",
            title: "Fried Chicken Roll (8pcs)",
            description: "W. cucumber, eel sauce.",
            price: "From $5.99",
            image: "https://images.unsplash.com/photo-1623341214823-1d0925c48b7f?q=80&w=800&auto=format&fit=crop",
            tags: ["Cooked", "Chicken"]
        },
        {
            id: "cr18",
            title: "Fried Calamari Roll (8pcs)",
            description: "W. cucumber, eel sauce.",
            price: "From $5.99",
            image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=800&auto=format&fit=crop",
            tags: ["Cooked", "Calamari"]
        },
        {
            id: "cr19",
            title: "Spicy Crab Roll (8pcs)",
            description: "",
            price: "From $5.99",
            image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=800&auto=format&fit=crop",
            tags: ["Spicy", "Cooked"]
        },
        {
            id: "cr20",
            title: "Boston Roll (8pcs)",
            description: "Cooked shrimp, avocado, cucumber.",
            price: "From $5.99",
            image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=800&auto=format&fit=crop",
            tags: ["Cooked", "Popular"]
        },
        {
            id: "cr21",
            title: "Salmon Skin Roll (8pcs)",
            description: "W. cucumber, eel sauce.",
            price: "From $6.50",
            image: "https://images.unsplash.com/photo-1599021419847-d8a2063a2e28?q=80&w=800&auto=format&fit=crop",
            tags: ["Cooked", "Skin"]
        },
        {
            id: "cr22",
            title: "Shrimp Tempura Roll (6pcs)",
            description: "W. cucumber, eel sauce.",
            price: "From $6.50",
            image: "https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=800&auto=format&fit=crop",
            tags: ["Cooked", "Tempura"]
        },
        {
            id: "cr23",
            title: "Spider Roll (6pcs)",
            description: "Deep fried soft shell crab, cucumber, eel sauce.",
            price: "From $6.50",
            image: "https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?q=80&w=800&auto=format&fit=crop",
            tags: ["Cooked", "Spider"]
        },
        {
            id: "cr24",
            title: "Spicy Roll (8pcs)",
            description: "Spicy seasoned roll.",
            price: "From $6.50",
            image: "https://images.unsplash.com/photo-1598514983318-2f64f8f4796c?q=80&w=800&auto=format&fit=crop",
            tags: ["Spicy", "Raw"]
        },
        {
            id: "cr25",
            title: "Saba Roll (6pcs)",
            description: "Mackerel, onions.",
            price: "From $6.00",
            image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "Mackerel"]
        },
        {
            id: "cr26",
            title: "Tuna Avocado / Cucumber Roll (8pcs)",
            description: "W. Crunch.",
            price: "From $6.50",
            image: "https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "Tuna"]
        },
        {
            id: "cr27",
            title: "Eel Avocado / Cucumber Roll (8pcs)",
            description: "W. Crunch.",
            price: "From $6.50",
            image: "https://images.unsplash.com/photo-1582450871972-ab5ca641643d?q=80&w=800&auto=format&fit=crop",
            tags: ["Cooked", "Eel"]
        },
        {
            id: "cr28",
            title: "White Fish Avocado / Cucumber Roll (8pcs)",
            description: "W. Crunch.",
            price: "From $6.50",
            image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "White Fish"]
        },
        {
            id: "cr29",
            title: "Spicy Tuna Roll (8pcs)",
            description: "Fresh tuna mixed with spicy mayo.",
            price: "From $6.50",
            image: "https://images.unsplash.com/photo-1598514983318-2f64f8f4796c?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "Spicy"]
        },
        {
            id: "cr30",
            title: "Spicy Salmon Roll (8pcs)",
            description: "Fresh salmon mixed with spicy mayo.",
            price: "From $6.50",
            image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "Spicy"]
        },
        {
            id: "cr31",
            title: "White Crab Roll (8pcs)",
            description: "Crabstick, avocado, mayo sauce.",
            price: "From $6.50",
            image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=800&auto=format&fit=crop",
            tags: ["Cooked", "Crab"]
        },
        {
            id: "cr32",
            title: "Salmon Tempura Roll (8pcs)",
            description: "Deep fried salmon tempura, avocado, eel sauce.",
            price: "From $7.00",
            image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=800&auto=format&fit=crop",
            tags: ["Cooked", "Tempura"]
        },
        {
            id: "cr33",
            title: "Alaskan Roll (8pcs)",
            description: "Fresh salmon, avocado, cucumber.",
            price: "From $6.50",
            image: "https://images.unsplash.com/photo-1617196034096-16408bb3fce3?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "Fresh"]
        },
        {
            id: "cr34",
            title: "Philadelphia Roll (8pcs)",
            description: "Smoke salmon, cream cheese, avocado.",
            price: "From $6.50",
            image: "https://images.unsplash.com/photo-1615484477780-d394b3389e6e?q=80&w=800&auto=format&fit=crop",
            tags: ["Smoked", "Cheese"]
        },
        {
            id: "cr35",
            title: "Tai Roll (8pcs)",
            description: "Tilapia, jalapeno, crunch, sriracha sauce.",
            price: "From $6.50",
            image: "https://images.unsplash.com/photo-1558985250-27a406d64cb3?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "Spicy"]
        },
        {
            id: "cr36",
            title: "Spicy Tako Roll",
            description: "Spicy octopus roll.",
            price: "From $6.50",
            image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=800&auto=format&fit=crop",
            tags: ["Cooked", "Spicy"]
        }
    ],
    nigiriAndSashimi: [
        {
            id: "ns1",
            title: "Avocado",
            description: "",
            price: "$3.99",
            image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?q=80&w=800&auto=format&fit=crop",
            tags: ["Vegetarian", "Nigiri/Sashimi"]
        },
        {
            id: "ns2",
            title: "Cucumber",
            description: "",
            price: "$3.99",
            image: "https://images.unsplash.com/photo-1558985250-27a406d64cb3?q=80&w=800&auto=format&fit=crop",
            tags: ["Vegetarian", "Nigiri/Sashimi"]
        },
        {
            id: "ns3",
            title: "Cooked Shrimp",
            description: "Cooked shrimp.",
            price: "$4.99",
            image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=800&auto=format&fit=crop",
            tags: ["Cooked", "Nigiri/Sashimi"]
        },
        {
            id: "ns4",
            title: "Crab Meat",
            description: "Crab stick.",
            price: "$4.99",
            image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=800&auto=format&fit=crop",
            tags: ["Cooked", "Nigiri/Sashimi"]
        },
        {
            id: "ns5",
            title: "Mackerel",
            description: "",
            price: "$4.99",
            image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "Nigiri/Sashimi"]
        },
        {
            id: "ns6",
            title: "Surf Clam",
            description: "",
            price: "$4.99",
            image: "https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "Nigiri/Sashimi"]
        },
        {
            id: "ns7",
            title: "Sweet Eggs",
            description: "Sushi eggs.",
            price: "$4.99",
            image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?q=80&w=800&auto=format&fit=crop",
            tags: ["Cooked", "Nigiri/Sashimi"]
        },
        {
            id: "ns8",
            title: "Tofu Skin",
            description: "",
            price: "$4.99",
            image: "https://images.unsplash.com/photo-1582450871972-ab5ca641643d?q=80&w=800&auto=format&fit=crop",
            tags: ["Vegetarian", "Nigiri/Sashimi"]
        },
        {
            id: "ns9",
            title: "Salmon",
            description: "Fresh Salmon.",
            price: "$5.50",
            image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "Nigiri/Sashimi"]
        },
        {
            id: "ns10",
            title: "Sea Eel",
            description: "Sea eel.",
            price: "$5.50",
            image: "https://images.unsplash.com/photo-1603133872878-684f57fa0488?q=80&w=800&auto=format&fit=crop",
            tags: ["Cooked", "Nigiri/Sashimi"]
        },
        {
            id: "ns11",
            title: "Smoked Salmon",
            description: "",
            price: "$5.50",
            image: "https://images.unsplash.com/photo-1599021419847-d8a2063a2e28?q=80&w=800&auto=format&fit=crop",
            tags: ["Smoked", "Nigiri/Sashimi"]
        },
        {
            id: "ns12",
            title: "Spicy Crab",
            description: "",
            price: "$5.50",
            image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=800&auto=format&fit=crop",
            tags: ["Spicy", "Nigiri/Sashimi"]
        },
        {
            id: "ns13",
            title: "Squid",
            description: "",
            price: "$5.50",
            image: "https://images.unsplash.com/photo-1617196034096-16408bb3fce3?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "Nigiri/Sashimi"]
        },
        {
            id: "ns14",
            title: "Tilapia",
            description: "",
            price: "$5.50",
            image: "https://images.unsplash.com/photo-1558985250-27a406d64cb3?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "Nigiri/Sashimi"]
        },
        {
            id: "ns15",
            title: "Tobiko (Red/Black)",
            description: "",
            price: "$5.50",
            image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "Nigiri/Sashimi"]
        },
        {
            id: "ns16",
            title: "Tuna",
            description: "Fresh Tuna.",
            price: "$5.50",
            image: "https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "Nigiri/Sashimi"]
        },
        {
            id: "ns17",
            title: "Yellow Tail",
            description: "Hamachi.",
            price: "$5.50",
            image: "https://images.unsplash.com/photo-1582450871972-ab5ca641643d?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "Nigiri/Sashimi"]
        },
        {
            id: "ns18",
            title: "White Tuna",
            description: "",
            price: "$5.50",
            image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "Nigiri/Sashimi"]
        },
        {
            id: "ns19",
            title: "Scallop",
            description: "",
            price: "$6.50",
            image: "https://images.unsplash.com/photo-1603133872878-684f57fa0488?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "Nigiri/Sashimi"]
        },
        {
            id: "ns20",
            title: "Spicy Scallop",
            description: "",
            price: "$7.00",
            image: "https://images.unsplash.com/photo-1599021419847-d8a2063a2e28?q=80&w=800&auto=format&fit=crop",
            tags: ["Spicy", "Nigiri/Sashimi"]
        },
        {
            id: "ns21",
            title: "Ikura",
            description: "Salmon roe.",
            price: "$7.50",
            image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "Roe"]
        },
        {
            id: "ns22",
            title: "Sweet Shrimp",
            description: "Amaebi.",
            price: "$7.50",
            image: "https://images.unsplash.com/photo-1569058242253-92a9c755a293?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "Nigiri/Sashimi"]
        },
        {
            id: "ns23",
            title: "Torched Salmon",
            description: "",
            price: "$7.50",
            image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=800&auto=format&fit=crop",
            tags: ["Seared", "Nigiri/Sashimi"]
        },
        {
            id: "ns24",
            title: "Masago",
            description: "Smelt eggs.",
            price: "$5.50",
            image: "https://images.unsplash.com/photo-1615485925822-754143093282?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "Roe"]
        },
        {
            id: "ns25",
            title: "Octopus",
            description: "",
            price: "$5.50",
            image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=800&auto=format&fit=crop",
            tags: ["Cooked", "Nigiri/Sashimi"]
        },
        {
            id: "ns26",
            title: "Fatty Salmon",
            description: "",
            price: "$8.00",
            image: "https://images.unsplash.com/photo-1615485925822-754143093282?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "Premium"]
        }
    ],
    bowlsAndRice: [
        {
            id: "br1",
            title: "1. Salmon Poke Bowl (Raw)",
            description: "Salmon, avocado, corn, beans, seaweed salad, rice.",
            price: "From $14.99",
            image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop",
            tags: ["Bowl", "Raw"]
        },
        {
            id: "br2",
            title: "2. Tuna Bowl (Raw)",
            description: "Tuna, avocado, corn, beans, seaweed salad, rice.",
            price: "From $14.99",
            image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=800&auto=format&fit=crop",
            tags: ["Bowl", "Raw"]
        },
        {
            id: "br3",
            title: "3. Tuna & Salmon Poke Bowl (Raw)",
            description: "Tuna, salmon, avocado, corn, beans, seaweed salad, rice.",
            price: "From $15.99",
            image: "https://images.unsplash.com/photo-1595155990264-b594b2ab6298?q=80&w=800&auto=format&fit=crop",
            tags: ["Bowl", "Raw"]
        },
        {
            id: "br4",
            title: "4. Pepper Salmon Poke Bowl (Seared)",
            description: "Pepper salmon, avocado, corn, beans, seaweed salad, rice.",
            price: "From $15.99",
            image: "https://images.unsplash.com/photo-1552611052-cd48437a898b?q=80&w=800&auto=format&fit=crop",
            tags: ["Bowl", "Seared"]
        },
        {
            id: "br5",
            title: "5. Pepper Tuna Poke Bowl (Raw)",
            description: "Pepper tuna, avocado, corn, beans, seaweed salad, rice.",
            price: "From $15.99",
            image: "https://images.unsplash.com/photo-1583623025817-d180a4795b29?q=80&w=800&auto=format&fit=crop",
            tags: ["Bowl", "Raw"]
        },
        {
            id: "br6",
            title: "6. Unagi Bowl (Well Done)",
            description: "Eel, avocado, corn, beans, seaweed salad, rice.",
            price: "From $15.99",
            image: "https://images.unsplash.com/photo-1582450871972-ab5ca641643d?q=80&w=800&auto=format&fit=crop",
            tags: ["Bowl", "Eel"]
        },
        {
            id: "br7",
            title: "7. Fresh Bowl (Raw)",
            description: "10pcs. Sliced assorted sashimi over the sushi rice.",
            price: "From $19.99",
            image: "https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=800&auto=format&fit=crop",
            tags: ["Bowl", "Sashimi"]
        },
        {
            id: "br8",
            title: "08. Sweet & Sour Chicken Bowls",
            description: "Fried Chicken w. S & S Sauce. Rice.",
            price: "From $14.99",
            image: "https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?q=80&w=800&auto=format&fit=crop",
            tags: ["Bowl", "Chicken"]
        },
        {
            id: "br9",
            title: "09. Katsu Chicken Bowl (Well Done)",
            description: "Deep fried crispy chicken vegetable over the sushi rice, eel sauce.",
            price: "From $14.99",
            image: "https://images.unsplash.com/photo-1569058242253-92a9c755a293?q=80&w=800&auto=format&fit=crop",
            tags: ["Bowl", "Crispy"]
        },
        {
            id: "br10",
            title: "10. Chicken Fried Rice",
            description: "W. Egg, Carrot, Onion, Green Onion.",
            price: "From $14.99",
            image: "https://images.unsplash.com/photo-1603133872878-684f57fa0488?q=80&w=800&auto=format&fit=crop",
            tags: ["Rice", "Wok"]
        },
        {
            id: "br11",
            title: "11. Shrimp Fried Rice",
            description: "W. Egg, Carrot, Onion, Green Onion.",
            price: "From $14.99",
            image: "https://images.unsplash.com/photo-1599021419847-d8a2063a2e28?q=80&w=800&auto=format&fit=crop",
            tags: ["Rice", "Seafood"]
        },
        {
            id: "br12",
            title: "12. Chicken & Shrimp Fried Rice",
            description: "W. Egg, Carrot, Onion, Green Onion.",
            price: "From $15.99",
            image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=800&auto=format&fit=crop",
            tags: ["Rice", "Combo"]
        }
    ],
    appetizers: [
        {
            id: "app1",
            title: "Miso Soup (Spicy available)",
            description: "Soybean broth with Tofu, dry seaweed, green onion.",
            price: "$1.99",
            image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=800&auto=format&fit=crop",
            tags: ["Hot", "Soup"]
        },
        {
            id: "app2",
            title: "Sesame Ball (5pcs)",
            description: "Deep fried sesame balls with red bean paste inside.",
            price: "$5.50",
            image: "https://images.unsplash.com/photo-1558985250-27a406d64cb3?q=80&w=800&auto=format&fit=crop",
            tags: ["Sweet", "Hot"]
        },
        {
            id: "app3",
            title: "Crab Rangoon (4pcs)",
            description: "Deep fried cream cheese, onions, crab meat with sweet chili sauce.",
            price: "$5.50",
            image: "https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?q=80&w=800&auto=format&fit=crop",
            tags: ["Hot", "Popular"]
        },
        {
            id: "app4",
            title: "Spicy Edamame",
            description: "Steamed soy beans with sea salt & spicy seasoning.",
            price: "$5.95",
            image: "https://images.unsplash.com/photo-1615485925822-754143093282?q=80&w=800&auto=format&fit=crop",
            tags: ["Spicy", "Vegetarian"]
        },
        {
            id: "app5",
            title: "Takoyaki (5pcs)",
            description: "Deep fried crispy octopus puffs with bonito, sesame seeds, house mayo, eel sauce.",
            price: "$6.50",
            image: "https://images.unsplash.com/photo-1510346283921-12d8544c062c?q=80&w=800&auto=format&fit=crop",
            tags: ["Hot", "Street Food"]
        },
        {
            id: "app6",
            title: "Fried Chicken",
            description: "Deep fried house style chicken with house mayo sauce and eel sauce.",
            price: "$7.99",
            image: "https://images.unsplash.com/photo-1569058242253-92a9c755a293?q=80&w=800&auto=format&fit=crop",
            tags: ["Hot", "Crispy"]
        },
        {
            id: "app7",
            title: "Jalapeno Popper (4pcs)",
            description: "Deep fried jalapeno, crab meat, cream cheese with eel sauce, spicy mayo sauce.",
            price: "$7.99",
            image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=800&auto=format&fit=crop",
            tags: ["Spicy", "Hot"]
        },
        {
            id: "app8",
            title: "Fried Oyster (5pcs)",
            description: "Served with sweet chili sauce, onion, sesame seeds, eel sauce.",
            price: "$8.99",
            image: "https://images.unsplash.com/photo-1615485925822-754143093282?q=80&w=800&auto=format&fit=crop",
            tags: ["Seafood", "Hot"]
        },
        {
            id: "app9",
            title: "Rock N Shrimp (8pcs)",
            description: "Deep Fried crispy shrimp with sweet creamy sauce, masago, sesame.",
            price: "$9.99",
            image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=800&auto=format&fit=crop",
            tags: ["Signature", "Hot"]
        },
        {
            id: "app10",
            title: "Edamame",
            description: "Steamed soy beans with sea salt.",
            price: "$5.50",
            image: "https://images.unsplash.com/photo-1615485925822-754143093282?q=80&w=800&auto=format&fit=crop",
            tags: ["Vegetarian", "Healthy"]
        },
        {
            id: "app11",
            title: "Veg Egg Roll (4pcs)",
            description: "Deep fried veg egg roll with sweet chili sauce.",
            price: "$5.50",
            image: "https://images.unsplash.com/photo-1606346853609-54876b5f49c0?q=80&w=800&auto=format&fit=crop",
            tags: ["Vegetarian", "Hot"]
        },
        {
            id: "app12",
            title: "Shumai (6pcs)",
            description: "Deep fried shrimp dumplings with sweet chili sauce.",
            price: "$5.50",
            image: "https://images.unsplash.com/photo-1496116218417-1a781b1c423c?q=80&w=800&auto=format&fit=crop",
            tags: ["Dumplings", "Hot"]
        },
        {
            id: "app13",
            title: "Gyoza (6pcs)",
            description: "Japanese pan fried pork dumplings with house ginger sauce.",
            price: "$6.50",
            image: "https://images.unsplash.com/photo-1496116218417-1a781b1c423c?q=80&w=800&auto=format&fit=crop",
            tags: ["Pork", "Hot"]
        },
        {
            id: "app14",
            title: "Soft Shell Crab (2pcs)",
            description: "Deep fried soft shell crab with sweet chili, eel sauce.",
            price: "$6.50",
            image: "https://images.unsplash.com/photo-1599021419847-d8a2063a2e28?q=80&w=800&auto=format&fit=crop",
            tags: ["Seafood", "Crispy"]
        },
        {
            id: "app15",
            title: "Sweet & Sour Chicken",
            description: "Deep fried chicken with sweet & sour sauce.",
            price: "$7.99",
            image: "https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?q=80&w=800&auto=format&fit=crop",
            tags: ["Classic", "Hot"]
        },
        {
            id: "app16",
            title: "Fried Calamari (8pcs)",
            description: "Deep fried calamari rings with sweet chili sauce, eel sauce.",
            price: "$7.99",
            image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=800&auto=format&fit=crop",
            tags: ["Seafood", "Hot"]
        },
        {
            id: "app17",
            title: "Bake Mussels (4pcs)",
            description: "Baked Mussels with spicy crab chef special sauce.",
            price: "$8.99",
            image: "https://images.unsplash.com/photo-1519708227418-c8fd9a3a2720?q=80&w=800&auto=format&fit=crop",
            tags: ["Baked", "Hot"]
        },
        {
            id: "app18",
            title: "Tempura Mix (8pcs)",
            description: "2 Crab Rangoon, 2 Egg Roll, 4 Shrimp.",
            price: "$10.99",
            image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=800&auto=format&fit=crop",
            tags: ["Sample", "Hot"]
        }
    ],
    platters: [
        {
            id: "pl1",
            title: "A. Any 6 Classic Rolls",
            description: "Pick any 6 Classic Rolls.",
            price: "$32.99",
            image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=800&auto=format&fit=crop",
            tags: ["Party", "Value"]
        },
        {
            id: "pl2",
            title: "Sushi Platter",
            description: "2pcs Salmon, 2pcs Tuna, 2pcs Shrimp, 2pcs White Tuna, one California Roll.",
            price: "$24.99",
            image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=800&auto=format&fit=crop",
            tags: ["Assorted", "Popular"]
        },
        {
            id: "pl3",
            title: "Sashimi Platter",
            description: "3pcs Salmon, 3pcs Tuna, 3pcs Yellowtail, 3pcs White Tuna.",
            price: "$28.99",
            image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "Fresh"]
        },
        {
            id: "pl4",
            title: "Kimura Sushi & Sashimi Combo",
            description: "Chef choice 9pcs Sashimi & 5pcs Sushi with one Rainbow roll.",
            price: "$34.99",
            image: "https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?q=80&w=800&auto=format&fit=crop",
            tags: ["Chef's Choice", "Combo"]
        },
        {
            id: "pl5",
            title: "Tray A (73pcs)",
            description: "1 Godzilla, 1 Dragon, 1 Hot Angel, 2 Fried Crackers, 2 Crazy Chicago, 1 Rainbow, 5pcs Salmon, 5pcs Tuna, 5pcs White Tuna.",
            price: "$109.00",
            image: "https://images.unsplash.com/photo-1563612116625-3012372fccce?q=80&w=800&auto=format&fit=crop",
            tags: ["Large Party", "Feast"]
        },
        {
            id: "pl6",
            title: "Tray B (84pcs)",
            description: "2 Rainbow, 2 Philadelphia, 2 California, 1 Godzilla, 1 Crazy Chicago, 1 Dragon, 1 Cubs.",
            price: "$86.00",
            image: "https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=800&auto=format&fit=crop",
            tags: ["Large Party", "Variety"]
        },
        {
            id: "pl7",
            title: "Tray C (50pcs)",
            description: "1 Dragon roll, 1 Spicy crab, 1 Godzilla, 1 Crazy Chicago, 1 Philadelphia, 6pcs Salmon Nigiri.",
            price: "$63.00",
            image: "https://images.unsplash.com/photo-1617196034096-16408bb3fce3?q=80&w=800&auto=format&fit=crop",
            tags: ["Medium Party", "Cooked & Raw"]
        },
        {
            id: "pl8",
            title: "Tray D (69pcs)",
            description: "6pcs Eel Sushi, 1 Fried cracker, 1 Dragon, 1 Crazy eel, 1 Crazy Chicago, 1 Godzillar.",
            price: "$69.00",
            image: "https://images.unsplash.com/photo-1582450871972-ab5ca641643d?q=80&w=800&auto=format&fit=crop",
            tags: ["Eel Lovers", "Cooked"]
        }
    ],
    coldAppetizers: [
        {
            id: "ca1",
            title: "House Avocado Salad",
            description: "Lettuce salad, avocado with crunchy sauce.",
            price: "$5.50",
            image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800&auto=format&fit=crop",
            tags: ["Salad", "Vegetarian"]
        },
        {
            id: "ca2",
            title: "Cucumber Salad",
            description: "Sliced cucumber, dry seaweed, sesame, house sweet vinegar sauce.",
            price: "$5.99",
            image: "https://images.unsplash.com/photo-1604543506306-96b6e45b4a68?q=80&w=800&auto=format&fit=crop",
            tags: ["Salad", "Vegetarian"]
        },
        {
            id: "ca3",
            title: "Seaweed Salad",
            description: "Seaweed salad with cucumber and sesame.",
            price: "$6.99",
            image: "https://images.unsplash.com/photo-1615485403565-d05322987113?q=80&w=800&auto=format&fit=crop",
            tags: ["Salad", "Healthy"]
        },
        {
            id: "ca4",
            title: "Spicy Kani Salad",
            description: "Crab meat, cucumber, crunch, masago with eel sauce, spicy mayo.",
            price: "$7.50",
            image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?q=80&w=800&auto=format&fit=crop",
            tags: ["Salad", "Spicy"]
        },
        {
            id: "ca5",
            title: "Squid Salad",
            description: "Marinated squid with cucumber sesame chili oil.",
            price: "$7.50",
            image: "https://images.unsplash.com/photo-1548507204-629b1dd05929?q=80&w=800&auto=format&fit=crop",
            tags: ["Salad", "Seafood"]
        },
        {
            id: "ca6",
            title: "Avocado Wrap (4pcs)",
            description: "Avocado wrap inside with crawfish salad, potato crunch, chef sauce.",
            price: "$10.50",
            image: "https://images.unsplash.com/photo-1558985250-27a406d64cb3?q=80&w=800&auto=format&fit=crop",
            tags: ["Appetizer", "Creative"]
        },
        {
            id: "ca7",
            title: "Jalapeno Hamachi (6pcs)",
            description: "Yellowtail jalapeno tomato served with wasabi yuzu sauce.",
            price: "$11.50",
            image: "https://images.unsplash.com/photo-1595155990264-b594b2ab6298?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "Signature"]
        },
        {
            id: "ca8",
            title: "Naruto (5pcs)",
            description: "Salmon, crab meat, white tuna, avocado wrapped in cucumber served with sweet soy sauce.",
            price: "$11.50",
            image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?q=80&w=800&auto=format&fit=crop",
            tags: ["Raw", "No Rice"]
        },
        {
            id: "ca9",
            title: "Tuna Tataki (6pcs)",
            description: "Seared tuna, avocado, fried onion, tomato with ponzu sauce.",
            price: "$12.99",
            image: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=800&auto=format&fit=crop",
            tags: ["Seared", "Appetizer"]
        },
        {
            id: "ca10",
            title: "Chicago Tower",
            description: "Salmon, Tuna, spicy crab, avocado, seaweed salad, masago, eel sauce, yuzu sauce and onion.",
            price: "$13.99",
            image: "https://images.unsplash.com/photo-1562886866-26792348c6b7?q=80&w=800&auto=format&fit=crop",
            tags: ["Signature", "Tower"]
        }
    ],
    ramen: [
        {
            id: "rm1",
            title: "Vegetable Tofu Ramen",
            description: "Tofu, vegetable, carrot, mushroom. (Served with wood mushroom, sweet soy egg, corn, green onion, sesame).",
            price: "From $14.99",
            image: "https://images.unsplash.com/photo-1558985250-27a406d64cb3?q=80&w=800&auto=format&fit=crop",
            tags: ["Vegetarian", "Ramen"]
        },
        {
            id: "rm2",
            title: "Chashu (Pork Belly) Ramen",
            description: "House Style pork belly. (Served with wood mushroom, sweet soy egg, corn, green onion, sesame).",
            price: "From $15.99",
            image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=800&auto=format&fit=crop",
            tags: ["Pork", "Signature"]
        },
        {
            id: "rm3",
            title: "House Fried Chicken Ramen",
            description: "Deep fried chicken. (Served with wood mushroom, sweet soy egg, corn, green onion, sesame).",
            price: "From $15.99",
            image: "https://images.unsplash.com/photo-1623341214823-1d0925c48b7f?q=80&w=800&auto=format&fit=crop",
            tags: ["Chicken", "Crispy"]
        },
        {
            id: "rm4",
            title: "Shrimp Tempura Ramen",
            description: "Tempura shrimp. (Served with wood mushroom, sweet soy egg, corn, green onion, sesame).",
            price: "From $15.99",
            image: "https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=800&auto=format&fit=crop",
            tags: ["Seafood", "Tempura"]
        }
    ],
    buns: [
        {
            id: "bun1",
            title: "Mini Bun (2pcs)",
            description: "All buns come with avocado, lettuce, sesame.",
            price: "$8.95",
            image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?q=80&w=800&auto=format&fit=crop",
            tags: ["Buns", "Snack"]
        }
    ]
};

export default function MenuSection() {
    return (
        <section id="menu" className="py-24 px-4 sm:px-6 lg:px-8 bg-background relative">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-primary text-sm font-bold tracking-[0.2em] uppercase mb-4">Our Menu</h2>
                    <h3 className="text-4xl md:text-5xl font-serif font-medium text-foreground">A Taste of Perfection</h3>
                    <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                        Discover our carefully curated selection of signature rolls, fresh sashimi, and authentic kitchen entrees.
                    </p>
                </div>

                <Tabs defaultValue="houseSpecial" className="w-full">
                    <div className="flex justify-center mb-14 overflow-x-auto pb-4 scrollbar-none">
                        <TabsList className="bg-muted/30 p-1.5 rounded-full border border-border/40 h-auto flex-wrap justify-center gap-1">
                            <TabsTrigger value="houseSpecial" className="rounded-full px-6 py-2.5 text-sm md:text-base font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground min-w-[120px]">
                                House Specials
                            </TabsTrigger>
                            <TabsTrigger value="signature" className="rounded-full px-6 py-2.5 text-sm md:text-base font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground min-w-[120px]">
                                Signature Rolls
                            </TabsTrigger>
                            <TabsTrigger value="classicRolls" className="rounded-full px-6 py-2.5 text-sm md:text-base font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground min-w-[120px]">
                                Classic Roll
                            </TabsTrigger>
                            <TabsTrigger value="nigiriAndSashimi" className="rounded-full px-6 py-2.5 text-sm md:text-base font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground min-w-[120px]">
                                Nigiri & Sashimi
                            </TabsTrigger>
                            <TabsTrigger value="bowlsAndRice" className="rounded-full px-6 py-2.5 text-sm md:text-base font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground min-w-[120px]">
                                Sushi Bowls & Fried Rice
                            </TabsTrigger>
                            <TabsTrigger value="buns" className="rounded-full px-6 py-2.5 text-sm md:text-base font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground min-w-[120px]">
                                House Mini Buns
                            </TabsTrigger>
                            <TabsTrigger value="appetizers" className="rounded-full px-6 py-2.5 text-sm md:text-base font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground min-w-[120px]">
                                Hot Appetizers
                            </TabsTrigger>
                            <TabsTrigger value="platters" className="rounded-full px-6 py-2.5 text-sm md:text-base font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground min-w-[120px]">
                                Sushi Platter & Tray
                            </TabsTrigger>
                            <TabsTrigger value="coldAppetizers" className="rounded-full px-6 py-2.5 text-sm md:text-base font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground min-w-[120px]">
                                Cold Appetizers
                            </TabsTrigger>
                            <TabsTrigger value="ramen" className="rounded-full px-6 py-2.5 text-sm md:text-base font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground min-w-[120px]">
                                House Ramen
                            </TabsTrigger>
                        </TabsList>
                    </div>

                    <div className="min-h-[400px]">
                        {Object.entries(MENU_ITEMS).map(([category, items]) => (
                            <TabsContent key={category} value={category} className="mt-0 animate-in fade-in slide-in-from-bottom-8 duration-700">
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {items.map((item) => (
                                        <Card key={item.id} className="bg-card border-border/40 overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 group h-full flex flex-col">
                                            <div className="relative h-60 w-full overflow-hidden">
                                                <Image
                                                    src={item.image}
                                                    alt={item.title}
                                                    fill
                                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                                                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                                                    {item.tags.map(tag => (
                                                        <Badge key={tag} variant="secondary" className="bg-black/70 text-white backdrop-blur-md hover:bg-primary hover:text-primary-foreground font-medium border-none shadow-sm">
                                                            {tag}
                                                        </Badge>
                                                    ))}
                                                </div>
                                                <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-md text-primary px-3 py-1 rounded-full font-bold shadow-lg border border-primary/20">
                                                    {item.price}
                                                </div>
                                            </div>
                                            <CardHeader className="pb-3 flex-grow-0">
                                                <CardTitle className="text-xl font-serif text-foreground group-hover:text-primary transition-colors tracking-wide">{item.title}</CardTitle>
                                            </CardHeader>
                                            <CardContent className="flex-grow">
                                                <CardDescription className="text-muted-foreground text-sm leading-relaxed font-light">
                                                    {item.description}
                                                </CardDescription>
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            </TabsContent>
                        ))}
                    </div>
                </Tabs>
            </div>
        </section>
    );
}
