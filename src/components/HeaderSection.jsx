export default function HeaderSection() {
    return (
        <div className="main-container full-bg header-container">
            <div className="w-full h-auto">
                <div className="relative flex justify-between items-start">
                    <img className="w-full mt-12" src="/assets/imgs/others/header-say.png" alt="" />
                    <img className="w-full" src="/assets/imgs/others/name.png" alt="" />
                </div>
                <div className="relative flex justify-between">
                    <div className="block header-white-text">
                        <span className="text-[2.4rem]">
                            本グループは
                            炎上系
                        </span>
                        では
                        ございません。
                    </div>
                    <div className=" float-right min-w-48 mx-10 w-48 h-48 rounded-full">
                        <img className="w-full h-full hero-avatar" src="/assets/imgs/hero/hero.png" alt="" />
                    </div>
                </div>
                <div className="header-pink-text -mt-12">
                    地雷チャンが逸材を見つけ
                    <br />
                    2.5次元アイドルグループのメンバー
                    <br />
                    として迎え入れ、推す側・推される側の人生を
                    <br />
                    まとめて" 面白くしてやるぞ "という
                    <br />
                    プロジェクトです。
                </div>
                <div className="flex justify-center">
                    <img className="w-full -mt-24" src="/assets/imgs/others/caracter.png" alt="" />
                </div>
                <div className="-mt-[12rem] flex w-full justify-center">
                    <img className=" ml-[10rem] w-[14rem] h-auto" src="/assets/imgs/others/ani.png" alt="" />
                </div>
                <div className="flex justify-center flex-col items-center">
                    <button className="main-button">
                        オーディション応募はこちら
                    </button>
                    <p className="button-b-text mt-2">
                        締め切り：2026.06.30 （残りXX日） 審査料無料
                    </p>
                </div>
            </div>
        </div>

    )
}




